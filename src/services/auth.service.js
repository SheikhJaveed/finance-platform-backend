const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const ApiError = require('../utils/apiError');
const config = require('../config');
const prisma = require('../prisma');

const registerUser = async (uData) => {
  if (await prisma.user.findUnique({ where: { email: uData.email } })) {
    throw new ApiError(400, 'Email already taken');
  }
  const password = await bcrypt.hash(uData.password, 10);
  const user = await prisma.user.create({
    data: {
      ...uData,
      password
    }
  });
  
  delete user.password;
  return user;
};

const loginUserWithEmailAndPassword = async (email, password) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || user.status !== 'ACTIVE') {
    throw new ApiError(401, 'Incorrect email or password');
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new ApiError(401, 'Incorrect email or password');
  }
  return user;
};

const generateAuthToken = (user) => {
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );
  return token;
};

module.exports = {
  registerUser,
  loginUserWithEmailAndPassword,
  generateAuthToken,
};
