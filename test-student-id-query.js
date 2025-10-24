const axios = require('axios');

// 测试学生ID查询功能
async function testStudentIdQuery() {
  console.log('测试学生ID查询功能...\n');
  
  try {
    // 1. 先添加一个测试学生
    console.log('1. 添加测试学生...');
    const studentData = {
      name: "测试学生",
      studentId: "2021001",
      class: "计算机科学与技术1班",
      score: 85
    };
    
    let createdStudent;
    try {
      const createResponse = await axios.post('http://localhost:3001/api/students', studentData);
      createdStudent = createResponse.data;
      console.log('✓ 学生创建成功:', createdStudent);
    } catch (error) {
      console.error('✗ 创建学生失败:', error.response ? error.response.data : error.message);
      return;
    }
    
    // 2. 使用学生ID查询学生信息
    console.log('\n2. 使用学生ID查询学生信息...');
    try {
      const queryResponse = await axios.get(`http://localhost:3001/api/students/studentId/${studentData.studentId}`);
      console.log('✓ 学生ID查询成功:', queryResponse.data);
    } catch (error) {
      console.error('✗ 学生ID查询失败:', error.response ? error.response.data : error.message);
      if (error.response && error.response.status === 404) {
        console.log('   可能原因：');
        console.log('   1. 学生ID不存在');
        console.log('   2. 学生ID格式不正确');
        console.log('   3. 数据库中没有该学号的学生');
      }
    }
    
    // 3. 测试其他可能的学生ID
    console.log('\n3. 测试其他学生ID查询...');
    const testIds = ['2021002', '2021003', 'invalid-id'];
    
    for (const testId of testIds) {
      try {
        const queryResponse = await axios.get(`http://localhost:3001/api/students/studentId/${testId}`);
        console.log(`✓ 学生ID ${testId} 查询成功:`, queryResponse.data.name);
      } catch (error) {
        console.log(`✗ 学生ID ${testId} 查询失败:`, error.response ? error.response.data.message : error.message);
      }
    }
    
    // 4. 获取所有学生以验证数据
    console.log('\n4. 获取所有学生信息...');
    try {
      const allStudentsResponse = await axios.get('http://localhost:3001/api/students');
      console.log('✓ 获取所有学生成功，当前学生数量:', allStudentsResponse.data.length);
      console.log('学生列表:');
      allStudentsResponse.data.forEach(student => {
        console.log(`   - ${student.name} (${student.studentId})`);
      });
    } catch (error) {
      console.error('✗ 获取所有学生失败:', error.response ? error.response.data : error.message);
    }
    
    // 5. 清理测试数据
    console.log('\n5. 清理测试数据...');
    if (createdStudent) {
      try {
        await axios.delete(`http://localhost:3001/api/students/${createdStudent._id}`);
        console.log('✓ 测试数据清理成功');
      } catch (error) {
        console.error('✗ 测试数据清理失败:', error.response ? error.response.data : error.message);
      }
    }
    
    console.log('\n🎉 学生ID查询功能测试完成！');
    
  } catch (error) {
    console.error('\n❌ 测试过程中出现错误:');
    if (error.response) {
      console.error('状态码:', error.response.status);
      console.error('响应数据:', error.response.data);
    } else {
      console.error('错误信息:', error.message);
    }
  }
}

// 执行测试
testStudentIdQuery();