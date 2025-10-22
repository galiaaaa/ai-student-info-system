// 用 Express 写一个 POST /api/student 接口，接收姓名、学号参数，存入数据库并返回成功信息

const express = require('express');
const app = express();

// 中间件，用于解析JSON请求体
app.use(express.json());

// 模拟数据库存储
let students = [];

// POST /api/student 接口
app.post('/api/student', (req, res) => {
  try {
    // 获取请求体中的参数
    const { name, studentId } = req.body;
    
    // 参数验证
    if (!name || !studentId) {
      return res.status(400).json({
        success: false,
        message: '姓名和学号不能为空'
      });
    }
    
    // 检查学号是否已存在
    const existingStudent = students.find(s => s.studentId === studentId);
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: '学号已存在'
      });
    }
    
    // 创建学生对象
    const newStudent = {
      id: students.length + 1,
      name: name,
      studentId: studentId,
      createdAt: new Date()
    };
    
    // 存入"数据库"
    students.push(newStudent);
    
    // 返回成功信息
    res.status(201).json({
      success: true,
      message: '学生信息创建成功',
      data: newStudent
    });
    
  } catch (error) {
    // 错误处理
    res.status(500).json({
      success: false,
      message: '服务器内部错误',
      error: error.message
    });
  }
});

// 启动服务器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
});

module.exports = app;