const ApiError = require('../utils/apiError');
const prisma = require('../prisma');

const getAllUsers = async () => {
  return await prisma.user.findMany({
    where: { deletedAt: null },
    select: { id: true, email: true, name: true, role: true, status: true, createdAt: true }
  });
};

const getUserById = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, email: true, name: true, role: true, status: true, createdAt: true, deletedAt: true }
  });
  if (!user || user.deletedAt) {
    throw new ApiError(404, 'User not found');
  }
  return user;
};

const updateUser = async (id, updateBody) => {
  await getUserById(id);
  const user = await prisma.user.update({
    where: { id },
    data: updateBody,
    select: { id: true, email: true, name: true, role: true, status: true, createdAt: true }
  });
  return user;
};

const softDeleteUser = async (id) => {
  await getUserById(id);
  await prisma.user.update({
    where: { id },
    data: { deletedAt: new Date(), status: 'INACTIVE' }
  });
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  softDeleteUser,
};
