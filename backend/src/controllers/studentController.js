const Student = require('../models/Student');

// 获取所有学生信息
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 根据ID获取学生信息
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: '学生信息不存在' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 创建学生信息
exports.createStudent = async (req, res) => {
  try {
    const student = new Student(req.body);
    const newStudent = await student.save();
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 更新学生信息
exports.updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!student) {
      return res.status(404).json({ message: '学生信息不存在' });
    }
    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 删除学生信息
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: '学生信息不存在' });
    }
    res.json({ message: '学生信息删除成功' });
  } catch (error) {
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

    const students = await Student.find(filter);
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 根据学号精确查询学生
exports.getStudentByStudentId = async (req, res) => {
  try {
    const { studentId } = req.params;
    const student = await Student.findOne({ studentId });
    if (!student) {
      return res.status(404).json({ message: '学生信息不存在' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};