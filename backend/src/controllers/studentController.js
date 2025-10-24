const Student = require('../models/Student');

// 获取所有学生信息
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    console.log(`[INFO] 获取所有学生信息，共找到 ${students.length} 条记录`);
    res.json(students);
  } catch (error) {
    console.error('[ERROR] 获取所有学生信息失败:', error.message);
    res.status(500).json({ message: error.message });
  }
};

// 根据ID获取学生信息 (MongoDB ObjectId)
exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`[INFO] 根据ID查询学生信息: ${id}`);
    
    // 验证ID格式
    if (!id || id.length !== 24) {
      console.log(`[WARN] 无效的学生ID格式: ${id}`);
      return res.status(400).json({ message: '无效的学生ID格式' });
    }
    
    const student = await Student.findById(id);
    if (!student) {
      console.log(`[WARN] 未找到ID为 ${id} 的学生`);
      return res.status(404).json({ message: '学生信息不存在' });
    }
    
    console.log(`[INFO] 成功找到学生: ${student.name} (${student.studentId})`);
    res.json(student);
  } catch (error) {
    console.error(`[ERROR] 根据ID查询学生信息失败:`, error.message);
    res.status(500).json({ message: error.message });
  }
};

// 创建学生信息
exports.createStudent = async (req, res) => {
  try {
    const student = new Student(req.body);
    const newStudent = await student.save();
    console.log(`[INFO] 学生信息创建成功: ${newStudent.name} (${newStudent.studentId})`);
    res.status(201).json(newStudent);
  } catch (error) {
    console.error('[ERROR] 创建学生信息失败:', error.message);
    res.status(400).json({ message: error.message });
  }
};

// 更新学生信息
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`[INFO] 更新学生信息: ${id}`);
    
    const student = await Student.findByIdAndUpdate(id, req.body, { new: true });
    if (!student) {
      console.log(`[WARN] 未找到ID为 ${id} 的学生，无法更新`);
      return res.status(404).json({ message: '学生信息不存在' });
    }
    
    console.log(`[INFO] 学生信息更新成功: ${student.name} (${student.studentId})`);
    res.json(student);
  } catch (error) {
    console.error('[ERROR] 更新学生信息失败:', error.message);
    res.status(400).json({ message: error.message });
  }
};

// 删除学生信息
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`[INFO] 删除学生信息: ${id}`);
    
    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      console.log(`[WARN] 未找到ID为 ${id} 的学生，无法删除`);
      return res.status(404).json({ message: '学生信息不存在' });
    }
    
    console.log(`[INFO] 学生信息删除成功: ${student.name} (${student.studentId})`);
    res.json({ message: '学生信息删除成功' });
  } catch (error) {
    console.error('[ERROR] 删除学生信息失败:', error.message);
    res.status(500).json({ message: error.message });
  }
};

// 根据条件筛选学生 (主分支版本)
exports.filterStudents = async (req, res) => {
  try {
    const { class: className, minScore, maxScore, name } = req.query;
    let filter = {};

    if (className) {
      filter.class = className;
    }

    if (name) {
      filter.name = new RegExp(name, 'i');
    }

    if (minScore || maxScore) {
      filter.score = {};
      if (minScore) filter.score.$gte = Number(minScore);
      if (maxScore) filter.score.$lte = Number(maxScore);
    }

    console.log(`[INFO] 筛选学生信息，条件:`, filter);
    const students = await Student.find(filter);
    console.log(`[INFO] 筛选完成，共找到 ${students.length} 条记录`);
    res.json(students);
  } catch (error) {
    console.error('[ERROR] 筛选学生信息失败:', error.message);
    res.status(500).json({ message: error.message });
  }
};

// 根据学号精确查询学生
exports.getStudentByStudentId = async (req, res) => {
  try {
    const { studentId } = req.params;
    console.log(`[INFO] 根据学号查询学生信息: ${studentId}`);
    
    // 验证学号
    if (!studentId) {
      console.log(`[WARN] 学号不能为空`);
      return res.status(400).json({ message: '学号不能为空' });
    }
    
    const student = await Student.findOne({ studentId });
    if (!student) {
      console.log(`[WARN] 未找到学号为 ${studentId} 的学生`);
      return res.status(404).json({ message: '学生信息不存在' });
    }
    
    console.log(`[INFO] 成功找到学生: ${student.name} (${student.studentId})`);
    res.json(student);
  } catch (error) {
    console.error(`[ERROR] 根据学号查询学生信息失败:`, error.message);
    res.status(500).json({ message: error.message });
  }
};