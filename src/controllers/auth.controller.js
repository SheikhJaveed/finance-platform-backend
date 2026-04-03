const authService = require('../services/auth.service');

const register = async (req, res, next) => {
  try {
    const user = await authService.registerUser(req.body);
    const token = authService.generateAuthToken(user);
    res.status(201).json({ success: true, user, token });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await authService.loginUserWithEmailAndPassword(email, password);
    const token = authService.generateAuthToken(user);
    const userWithoutPassword = { ...user };
    delete userWithoutPassword.password;
    res.json({ success: true, user: userWithoutPassword, token });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  register,
  login,
};
