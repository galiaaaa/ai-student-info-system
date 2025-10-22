const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// 获取所有学生信息
router.get('/', studentController.getAllStudents);

// 根据ID获取学生信息
router.get('/:id', studentController.getStudentById);

// 根据学号获取学生信息
router.get('/studentId/:studentId', studentController.getStudentByStudentId);

// 创建学生信息
router.post('/', studentController.createStudent);

// 更新学生信息
router.put('/:id', studentController.updateStudent);

// 删除学生信息
router.delete('/:id', studentController.deleteStudent);

// 根据条件筛选学生
router.get('/filter', studentController.filterStudents);

module.exports = router;