const prisma = require('../prisma');

const getSummary = async () => {
  const records = await prisma.financialRecord.findMany({
    where: { deletedAt: null },
    select: { amount: true, type: true }
  });

  let income = 0;
  let expenses = 0;

  records.forEach(r => {
    if (r.type === 'INCOME') income += r.amount;
    if (r.type === 'EXPENSE') expenses += r.amount;
  });

  return {
    totalIncome: income,
    totalExpenses: expenses,
    netBalance: income - expenses
  };
};

const getCategorySummary = async () => {
  const records = await prisma.financialRecord.findMany({
    where: { deletedAt: null },
    select: { amount: true, type: true, category: true }
  });

  const categories = {};
  records.forEach(r => {
    if (!categories[r.category]) {
      categories[r.category] = { INCOME: 0, EXPENSE: 0, overall: 0 };
    }
    categories[r.category][r.type] += r.amount;
    categories[r.category].overall += (r.type === 'INCOME' ? r.amount : -r.amount);
  });

  return categories;
};

const getTrends = async () => {
  // Mock logic or raw query for monthly trends
  // Using simple findMany for sqlite/pg compatibility without raw SQL for simplicity
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

  const records = await prisma.financialRecord.findMany({
    where: { deletedAt: null, date: { gte: oneYearAgo } },
    select: { amount: true, type: true, date: true }
  });

  const months = {};
  records.forEach(r => {
    const monthKey = `${r.date.getFullYear()}-${(r.date.getMonth() + 1).toString().padStart(2, '0')}`;
    if (!months[monthKey]) {
      months[monthKey] = { INCOME: 0, EXPENSE: 0 };
    }
    months[monthKey][r.type] += r.amount;
  });

  return months;
};

const getRecent = async () => {
  return await prisma.financialRecord.findMany({
    where: { deletedAt: null },
    orderBy: { date: 'desc' },
    take: 10,
    include: { createdBy: { select: { name: true } } }
  });
};

module.exports = {
  getSummary,
  getCategorySummary,
  getTrends,
  getRecent,
};
