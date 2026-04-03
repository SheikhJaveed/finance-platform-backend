const { z } = require('zod');

const updateUser = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: z.object({
    name: z.string().min(1).optional(),
  }),
});

const updateRole = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: z.object({
    role: z.enum(['VIEWER', 'ANALYST', 'ADMIN']),
  }),
});

const updateStatus = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: z.object({
    status: z.enum(['ACTIVE', 'INACTIVE']),
  }),
});

const getOrDeleteUser = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
});

module.exports = {
  updateUser,
  updateRole,
  updateStatus,
  getOrDeleteUser,
};
