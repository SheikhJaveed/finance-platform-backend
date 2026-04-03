const prisma = require('../src/prisma');
const bcrypt = require('bcryptjs');

async function main() {
  await prisma.financialRecord.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash('admin123', 10);
  const analystPassword = await bcrypt.hash('analyst123', 10);
  const viewerPassword = await bcrypt.hash('viewer123', 10);

  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      password: adminPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  });

  const analyst = await prisma.user.create({
    data: {
      email: 'analyst@example.com',
      password: analystPassword,
      name: 'Analyst User',
      role: 'ANALYST',
    },
  });

  const viewer = await prisma.user.create({
    data: {
      email: 'viewer@example.com',
      password: viewerPassword,
      name: 'Viewer User',
      role: 'VIEWER',
    },
  });

  await prisma.financialRecord.createMany({
    data: [
      {
        amount: 5000,
        type: 'INCOME',
        category: 'Services',
        date: new Date('2026-03-01T10:00:00Z'),
        description: 'Consulting fees',
        createdById: admin.id,
      },
      {
        amount: 200,
        type: 'EXPENSE',
        category: 'Software',
        date: new Date('2026-03-05T12:00:00Z'),
        description: 'Cloud hosting',
        createdById: admin.id,
      },
      {
        amount: 8000,
        type: 'INCOME',
        category: 'Product',
        date: new Date('2026-03-10T09:00:00Z'),
        description: 'License sales',
        createdById: admin.id,
      },
    ],
  });

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
