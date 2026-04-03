const ApiError = require('../utils/apiError');
const prisma = require('../prisma');

const createRecord = async (recordData, userId) => {
  return await prisma.financialRecord.create({
    data: {
      ...recordData,
      date: new Date(recordData.date),
      createdById: userId,
    }
  });
};

const getRecords = async (filters) => {
  const { type, category, startDate, endDate, minAmount, maxAmount, search, page = 1, limit = 20 } = filters;
  
  const where = { deletedAt: null };
  if (type) where.type = type;
  if (category) where.category = category;
  
  if (startDate || endDate) {
    where.date = {};
    if (startDate) where.date.gte = new Date(startDate);
    if (endDate) where.date.lte = new Date(endDate);
  }
  
  if (minAmount || maxAmount) {
    where.amount = {};
    if (minAmount) where.amount.gte = parseFloat(minAmount);
    if (maxAmount) where.amount.lte = parseFloat(maxAmount);
  }

  if (search) {
    where.OR = [
      { description: { contains: search, mode: 'insensitive' } },
      { category: { contains: search, mode: 'insensitive' } }
    ];
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const take = parseInt(limit);

  const [records, total] = await Promise.all([
    prisma.financialRecord.findMany({
      where,
      skip,
      take,
      orderBy: { date: 'desc' },
      include: { createdBy: { select: { id: true, name: true, email: true } } }
    }),
    prisma.financialRecord.count({ where })
  ]);

  return { records, total, page: parseInt(page), limit: parseInt(limit) };
};

const getRecordById = async (id) => {
  const record = await prisma.financialRecord.findUnique({
    where: { id },
    include: { createdBy: { select: { id: true, name: true, email: true } } }
  });
  if (!record || record.deletedAt) {
    throw new ApiError(404, 'Record not found');
  }
  return record;
};

const updateRecord = async (id, updateBody) => {
  await getRecordById(id);
  const data = { ...updateBody };
  if (data.date) data.date = new Date(data.date);
  return await prisma.financialRecord.update({
    where: { id },
    data
  });
};

const softDeleteRecord = async (id) => {
  await getRecordById(id);
  await prisma.financialRecord.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};

module.exports = {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  softDeleteRecord,
};
