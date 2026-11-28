
const jwt = require('jsonwebtoken');
const ApiError = require('../utils/ApiError');

const adminMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return next(new ApiError(401, 'Token is required'));
  }

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return next(new ApiError(401, 'Invalid or expired token'));
  }

  if (decoded.role !== 'ADMIN') {
    return next(new ApiError(403, 'Admin only'));
  }

  next();
};

module.exports = adminMiddleware;
