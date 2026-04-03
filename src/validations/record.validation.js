const { z } = require('zod');

const createRecord = z.object({
  body: z.object({
    amount: z.number().positive(),
    type: z.enum(['INCOME', 'EXPENSE']),
    category: z.string().min(1),
    date: z.string().refine((val) => !isNaN(Date.parse(val)), {
      message: "Invalid date format. Try YYYY-MM-DD",
    }),
    description: z.string().optional(),
  }),
});

const updateRecord = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: z.object({
    amount: z.number().positive().optional(),
    type: z.enum(['INCOME', 'EXPENSE']).optional(),
    category: z.string().min(1).optional(),
    date: z.string().datetime().optional(),
    description: z.string().optional(),
  }),
});

const getOrDeleteRecord = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
});

const getRecords = z.object({
  query: z.object({
    type: z.enum(['INCOME', 'EXPENSE']).optional(),
    category: z.string().optional(),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
    minAmount: z.string().regex(/^\d+(\.\d+)?$/).optional(),
    maxAmount: z.string().regex(/^\d+(\.\d+)?$/).optional(),
    search: z.string().optional(),
    page: z.string().regex(/^\d+$/).optional(),
    limit: z.string().regex(/^\d+$/).optional(),
  }),
});

module.exports = {
  createRecord,
  updateRecord,
  getOrDeleteRecord,
  getRecords,
};
