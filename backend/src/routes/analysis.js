const express = require('express');
const router = express.Router();
const analysisController = require('../controllers/analysisController');

// 获取班级平均分
router.get('/average', analysisController.getClassAverage);

// 获取成绩分布
router.get('/distribution', analysisController.getScoreDistribution);

// 获取学生排名
router.get('/rankings', analysisController.getRankings);

// 生成学习建议
router.get('/recommendations', analysisController.generateRecommendations);

// 获取综合分析报告
router.get('/report', analysisController.getAnalysisReport);

module.exports = router;