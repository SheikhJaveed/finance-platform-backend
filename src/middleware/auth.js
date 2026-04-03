const jwt = require('jsonwebtoken');
const ApiError = require('../utils/apiError');
const config = require('../config');

const authenticate = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return next(new ApiError(401, 'Authentication required'));
  }

  try {
    const decoded = jwt.verify(token, config.jwt.secret);
    req.user = decoded; // Contains id, email, role
    next();
  } catch (err) {
    next(new ApiError(401, 'Invalid or expired token'));
  }
};

module.exports = authenticate;
