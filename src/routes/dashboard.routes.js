const express = require('express');
const dashboardController = require('../controllers/dashboard.controller');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);
// Dashboard accessible to ALL logged in users (Viewer, Analyst, Admin)

router.get('/summary', dashboardController.getSummary);
router.get('/category-summary', dashboardController.getCategorySummary);
router.get('/trends', dashboardController.getTrends);
router.get('/recent', dashboardController.getRecent);

module.exports = router;
