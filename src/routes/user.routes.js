const express = require('express');
const userController = require('../controllers/user.controller');
const auth = require('../middleware/auth');
const authorize = require('../middleware/rbac');
const validate = require('../middleware/validate');
const userValidation = require('../validations/user.validation');

const router = express.Router();

router.use(auth);

// Profile is accessible to any authenticated user
router.get('/me/profile', userController.getProfile);

// Admin only routes below
router.use(authorize('ADMIN'));

router.get('/', userController.getUsers);
router.get('/:id', validate(userValidation.getOrDeleteUser), userController.getUser);
router.patch('/:id', validate(userValidation.updateUser), userController.updateUser);
router.patch('/:id/role', validate(userValidation.updateRole), userController.assignRole);
router.patch('/:id/status', validate(userValidation.updateStatus), userController.updateStatus);
router.delete('/:id', validate(userValidation.getOrDeleteUser), userController.deleteUser);

module.exports = router;
