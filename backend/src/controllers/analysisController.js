const Student = require('../models/Student');

// 计算班级平均分
exports.getClassAverage = async (req, res) => {
  try {
    const { className } = req.query;
    if (!className) {
      return res.status(400).json({ message: '请提供班级名称' });
    }

    const students = await Student.find({ class: className });
    if (students.length === 0) {
      return res.status(404).json({ message: '未找到该班级的学生信息' });
    }

    const totalScore = students.reduce((sum, student) => sum + student.score, 0);
    const averageScore = totalScore / students.length;

    res.json({
      class: className,
      averageScore: parseFloat(averageScore.toFixed(2)),
      studentCount: students.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 获取成绩分布
exports.getScoreDistribution = async (req, res) => {
  try {
    const { className } = req.query;
    let filter = {};
    if (className) {
      filter.class = className;
    }

    const students = await Student.find(filter);
    if (students.length === 0) {
      return res.status(404).json({ message: '未找到学生信息' });
    }

    // 计算成绩分布
    const distribution = {
      '90-100': 0,
      '80-89': 0,
      '70-79': 0,
      '60-69': 0,
      'below60': 0
    };

    students.forEach(student => {
      const score = student.score;
      if (score >= 90) {
        distribution['90-100']++;
      } else if (score >= 80) {
        distribution['80-89']++;
      } else if (score >= 70) {
        distribution['70-79']++;
      } else if (score >= 60) {
        distribution['60-69']++;
      } else {
        distribution['below60']++;
      }
    });

    res.json({
      class: className || '全部班级',
      studentCount: students.length,
      scoreDistribution: distribution
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 获取学生排名
exports.getRankings = async (req, res) => {
  try {
    const { className } = req.query;
    let filter = {};
    if (className) {
      filter.class = className;
    }

    const students = await Student.find(filter).sort({ score: -1 });
    if (students.length === 0) {
      return res.status(404).json({ message: '未找到学生信息' });
    }

    // 计算排名
    const rankings = students.map((student, index) => ({
      id: student._id,
      studentId: student.studentId,
      name: student.name,
      class: student.class,
      score: student.score,
      rank: index + 1
    }));

    res.json({
      class: className || '全部班级',
      studentCount: students.length,
      rankings
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 生成学习建议
exports.generateRecommendations = async (req, res) => {
  try {
    const { className } = req.query;
    let filter = {};
    if (className) {
      filter.class = className;
    }

    const students = await Student.find(filter);
    if (students.length === 0) {
      return res.status(404).json({ message: '未找到学生信息' });
    }

    // 计算班级平均分
    const totalScore = students.reduce((sum, student) => sum + student.score, 0);
    const averageScore = totalScore / students.length;

    // 生成建议
    const recommendations = [];

    if (averageScore < 60) {
      recommendations.push('班级整体成绩偏低，建议加强基础知识学习');
    } else if (averageScore < 70) {
      recommendations.push('班级整体成绩中等，建议针对薄弱环节进行专项训练');
    } else if (averageScore < 80) {
      recommendations.push('班级整体成绩良好，建议继续保持并提高');
    } else if (averageScore < 90) {
      recommendations.push('班级整体成绩优秀，建议挑战更高难度内容');
    } else {
      recommendations.push('班级整体成绩非常优秀，建议参与竞赛等活动提升综合能力');
    }

    // 根据成绩分布生成建议
    const lowScoreCount = students.filter(s => s.score < 60).length;
    const lowScorePercentage = (lowScoreCount / students.length) * 100;

    if (lowScorePercentage > 30) {
      recommendations.push(`有${lowScorePercentage.toFixed(1)}%的学生不及格，建议重点关注这部分学生`);
    } else if (lowScorePercentage > 10) {
      recommendations.push(`有${lowScorePercentage.toFixed(1)}%的学生不及格，建议适当关注后进生`);
    }

    res.json({
      class: className || '全部班级',
      averageScore: parseFloat(averageScore.toFixed(2)),
      studentCount: students.length,
      recommendations
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 综合分析报告（新增）
exports.getAnalysisReport = async (req, res) => {
  try {
    console.log('[INFO] 调用综合分析报告接口');
    
    // 获取所有班级
    const classes = await Student.distinct('class');
    console.log('[INFO] 获取到班级列表:', classes);
    
    // 为每个班级生成分析数据
    const classReports = [];
    
    for (const className of classes) {
      const students = await Student.find({ class: className });
      
      if (students.length > 0) {
        // 计算平均分
        const totalScore = students.reduce((sum, student) => sum + student.score, 0);
        const averageScore = totalScore / students.length;
        
        // 计算成绩分布
        const distribution = {
          '90-100': 0,
          '80-89': 0,
          '70-79': 0,
          '60-69': 0,
          'below60': 0
        };
        
        students.forEach(student => {
          const score = student.score;
          if (score >= 90) {
            distribution['90-100']++;
          } else if (score >= 80) {
            distribution['80-89']++;
          } else if (score >= 70) {
            distribution['70-79']++;
          } else if (score >= 60) {
            distribution['60-69']++;
          } else {
            distribution['below60']++;
          }
        });
        
        classReports.push({
          class: className,
          studentCount: students.length,
          averageScore: parseFloat(averageScore.toFixed(2)),
          scoreDistribution: distribution
        });
      }
    }
    
    // 全校总体情况
    const allStudents = await Student.find();
    console.log('[INFO] 获取到所有学生数量:', allStudents.length);
    
    if (allStudents.length > 0) {
      const totalScore = allStudents.reduce((sum, student) => sum + student.score, 0);
      const overallAverage = totalScore / allStudents.length;
      
      const result = {
        overall: {
          studentCount: allStudents.length,
          averageScore: parseFloat(overallAverage.toFixed(2))
        },
        byClass: classReports
      };
      
      console.log('[INFO] 返回分析报告结果:', result);
      res.json(result);
    } else {
      const result = {
        overall: {
          studentCount: 0,
          averageScore: 0
        },
        byClass: []
      };
      
      console.log('[INFO] 返回空分析报告结果:', result);
      res.json(result);
    }
  } catch (error) {
    console.error('[ERROR] 综合分析报告接口出错:', error.message);
    res.status(500).json({ message: error.message });
  }
};