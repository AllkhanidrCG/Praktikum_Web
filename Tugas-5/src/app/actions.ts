"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

const allowedCategories = new Set([
  "Komputer",
  "Jaringan",
  "Elektronik",
  "Furniture",
  "Lainnya",
]);
const allowedConditions = new Set(["Baik", "Perlu Perbaikan", "Rusak"]);

function requiredText(formData: FormData, field: string, label: string) {
  const value = formData.get(field);
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${label} wajib diisi.`);
  }
  return value.trim();
}

function readInventoryForm(formData: FormData) {
  const code = requiredText(formData, "code", "Kode barang");
  const name = requiredText(formData, "name", "Nama barang");
  const category = requiredText(formData, "category", "Kategori");
  const location = requiredText(formData, "location", "Lokasi");
  const condition = requiredText(formData, "condition", "Kondisi");
  const quantityRaw = formData.get("quantity");
  if (typeof quantityRaw !== "string" || quantityRaw.trim().length === 0) {
    throw new Error("Jumlah unit wajib diisi.");
  }
  const quantityValue = Number(quantityRaw);
  const receivedAtValue = requiredText(formData, "receivedAt", "Tanggal diterima");
  const dateParts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(receivedAtValue);
  if (!dateParts) throw new Error("Tanggal diterima harus menggunakan format yang valid.");
  const [, year, month, day] = dateParts;
  const receivedAt = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day), 12));

  if (code.length > 30) throw new Error("Kode barang maksimal 30 karakter.");
  if (name.length > 120) throw new Error("Nama barang maksimal 120 karakter.");
  if (!allowedCategories.has(category)) throw new Error("Kategori barang tidak valid.");
  if (!allowedConditions.has(condition)) throw new Error("Kondisi barang tidak valid.");
  if (!Number.isInteger(quantityValue) || quantityValue < 0) {
    throw new Error("Jumlah unit harus berupa bilangan bulat nol atau lebih.");
  }
  if (
    !Number.isFinite(receivedAt.getTime()) ||
    receivedAt.toISOString().slice(0, 10) !== receivedAtValue
  ) {
    throw new Error("Tanggal diterima tidak valid.");
  }

  return {
    code,
    name,
    category,
    quantity: quantityValue,
    location,
    condition,
    isAvailable: formData.get("isAvailable") === "on",
    receivedAt,
  };
}

export async function getInventoryItems(searchTerm = "") {
  const keyword = searchTerm.trim();

  return prisma.labItem.findMany({
    where: keyword
      ? {
          OR: [
            { code: { contains: keyword } },
            { name: { contains: keyword } },
            { category: { contains: keyword } },
            { location: { contains: keyword } },
          ],
        }
      : undefined,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
  });
}

export async function createInventoryItem(formData: FormData) {
  await prisma.labItem.create({ data: readInventoryForm(formData) });
  revalidatePath("/");
}

export async function updateInventoryItem(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1) throw new Error("ID barang tidak valid.");

  await prisma.labItem.update({
    where: { id },
    data: readInventoryForm(formData),
  });
  revalidatePath("/");
}

export async function deleteInventoryItem(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1) throw new Error("ID barang tidak valid.");

  await prisma.labItem.delete({ where: { id } });
  revalidatePath("/");
}
