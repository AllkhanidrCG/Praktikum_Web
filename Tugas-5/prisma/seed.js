const items = [
  {
    code: "LAB-001",
    name: "Komputer Desktop Lenovo",
    category: "Komputer",
    quantity: 24,
    location: "Lab Komputer A",
    condition: "Baik",
    isAvailable: true,
    receivedAt: new Date("2025-08-12T12:00:00"),
  },
  {
    code: "LAB-002",
    name: "Router Mikrotik RB750",
    category: "Jaringan",
    quantity: 6,
    location: "Lemari Jaringan",
    condition: "Baik",
    isAvailable: true,
    receivedAt: new Date("2025-09-04T12:00:00"),
  },
  {
    code: "LAB-003",
    name: "Proyektor Epson",
    category: "Elektronik",
    quantity: 2,
    location: "Ruang Asisten",
    condition: "Perlu Perbaikan",
    isAvailable: false,
    receivedAt: new Date("2025-05-18T12:00:00"),
  },
  {
    code: "LAB-004",
    name: "Switch TP-Link 24 Port",
    category: "Jaringan",
    quantity: 4,
    location: "Lab Jaringan",
    condition: "Baik",
    isAvailable: true,
    receivedAt: new Date("2025-11-02T12:00:00"),
  },
  {
    code: "LAB-005",
    name: "Kursi Praktikum",
    category: "Furniture",
    quantity: 30,
    location: "Lab Komputer B",
    condition: "Rusak",
    isAvailable: false,
    receivedAt: new Date("2025-03-10T12:00:00"),
  },
];

async function main() {
  const { PrismaClient } = await import("@prisma/client");
  const prisma = new PrismaClient();

  try {
    for (const item of items) {
      await prisma.labItem.upsert({
        where: { code: item.code },
        update: item,
        create: item,
      });
    }
  } finally {
    await prisma.$disconnect();
  }
}

main()
  .catch((error) => {
    console.error("Gagal mengisi data awal inventaris:", error);
    process.exitCode = 1;
  });
