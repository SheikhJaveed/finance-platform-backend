const dashboardService = require('../services/dashboard.service');

const getSummary = async (req, res, next) => {
  try {
    const summary = await dashboardService.getSummary();
    res.json({ success: true, data: summary });
  } catch (err) {
    next(err);
  }
};

const getCategorySummary = async (req, res, next) => {
  try {
    const categories = await dashboardService.getCategorySummary();
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
};

const getTrends = async (req, res, next) => {
  try {
    const trends = await dashboardService.getTrends();
    res.json({ success: true, data: trends });
  } catch (err) {
    next(err);
  }
};

const getRecent = async (req, res, next) => {
  try {
    const recent = await dashboardService.getRecent();
    res.json({ success: true, data: recent });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getSummary,
  getCategorySummary,
  getTrends,
  getRecent,
};
