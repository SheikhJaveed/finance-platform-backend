const express = require('express');
const recordController = require('../controllers/record.controller');
const auth = require('../middleware/auth');
const authorize = require('../middleware/rbac');
const validate = require('../middleware/validate');
const recordValidation = require('../validations/record.validation');

const router = express.Router();

router.use(auth);

// Viewer cannot access records at all (per plan)
// Analyst can view, Admin can manage
router.use(authorize('ANALYST', 'ADMIN'));

router.get('/', validate(recordValidation.getRecords), recordController.getRecords);
router.get('/:id', validate(recordValidation.getOrDeleteRecord), recordController.getRecord);

// Admin only operations
router.post('/', authorize('ADMIN'), validate(recordValidation.createRecord), recordController.createRecord);
router.patch('/:id', authorize('ADMIN'), validate(recordValidation.updateRecord), recordController.updateRecord);
router.delete('/:id', authorize('ADMIN'), validate(recordValidation.getOrDeleteRecord), recordController.deleteRecord);

module.exports = router;
