const ApiError = require('../utils/apiError');

const validate = (schema) => (req, res, next) => {
  try {
    const validSchema = schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    // Replace req data with validated/transformed data
    req.body = validSchema.body;
    req.query = validSchema.query;
    req.params = validSchema.params;
    next();
  } catch (err) {
    const errors = err.errors.map(e => ({
      path: e.path.join('.'),
      message: e.message
    }));
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }
};

module.exports = validate;
