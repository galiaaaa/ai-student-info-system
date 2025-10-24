const axios = require('axios');

// 测试基础配置
const BASE_URL = 'http://localhost:3001';
const API_PREFIX = '/api';

// 测试用的学生数据
const testStudents = [
  {
    name: "张三",
    studentId: "2021001",
    class: "计算机科学与技术1班",
    score: 85
  },
  {
    name: "李四",
    studentId: "2021002",
    class: "计算机科学与技术1班",
    score: 92
  },
  {
    name: "王五",
    studentId: "2021003",
    class: "软件工程2班",
    score: 78
  }
];

// 测试函数
async function testAPI() {
  console.log('开始测试API...\n');
  
  try {
    // 1. 测试根路径
    console.log('1. 测试根路径...');
    const rootResponse = await axios.get(`${BASE_URL}/`);
    console.log('✓ 根路径响应:', rootResponse.data);
    
    // 2. 测试获取所有学生（初始应该为空）
    console.log('\n2. 测试获取所有学生...');
    const getAllResponse = await axios.get(`${BASE_URL}${API_PREFIX}/students`);
    console.log('✓ 获取所有学生成功，当前学生数量:', getAllResponse.data.length);
    
    // 3. 添加测试学生
    console.log('\n3. 添加测试学生...');
    const createdStudents = [];
    for (let i = 0; i < testStudents.length; i++) {
      const student = testStudents[i];
      try {
        const createResponse = await axios.post(`${BASE_URL}${API_PREFIX}/students`, student);
        createdStudents.push(createResponse.data);
        console.log(`✓ 学生${i+1}创建成功:`, createResponse.data.name);
      } catch (error) {
        console.error(`✗ 创建学生${i+1}失败:`, error.response ? error.response.data : error.message);
      }
    }
    
    // 4. 再次获取所有学生
    console.log('\n4. 再次获取所有学生...');
    const getAllResponse2 = await axios.get(`${BASE_URL}${API_PREFIX}/students`);
    console.log('✓ 获取所有学生成功，当前学生数量:', getAllResponse2.data.length);
    
    // 5. 根据ID获取学生信息
    if (createdStudents.length > 0) {
      console.log('\n5. 根据ID获取学生信息...');
      const studentId = createdStudents[0]._id;
      try {
        const getByIdResponse = await axios.get(`${BASE_URL}${API_PREFIX}/students/${studentId}`);
        console.log('✓ 根据ID获取学生成功:', getByIdResponse.data.name);
      } catch (error) {
        console.error('✗ 根据ID获取学生失败:', error.response ? error.response.data : error.message);
      }
    }
    
    // 6. 根据学号获取学生信息
    console.log('\n6. 根据学号获取学生信息...');
    try {
      const getByStudentIdResponse = await axios.get(`${BASE_URL}${API_PREFIX}/students/studentId/${testStudents[0].studentId}`);
      console.log('✓ 根据学号获取学生成功:', getByStudentIdResponse.data.name);
    } catch (error) {
      console.error('✗ 根据学号获取学生失败:', error.response ? error.response.data : error.message);
    }
    
    // 7. 测试筛选功能
    console.log('\n7. 测试筛选功能...');
    try {
      const filterResponse = await axios.get(`${BASE_URL}${API_PREFIX}/students/filter?class=${encodeURIComponent('计算机科学与技术1班')}`);
      console.log('✓ 筛选功能测试成功，找到学生数量:', filterResponse.data.length);
    } catch (error) {
      console.error('✗ 筛选功能测试失败:', error.response ? error.response.data : error.message);
    }
    
    // 8. 测试分析API
    console.log('\n8. 测试分析API...');
    try {
      const averageResponse = await axios.get(`${BASE_URL}${API_PREFIX}/analysis/average?className=${encodeURIComponent('计算机科学与技术1班')}`);
      console.log('✓ 平均分计算成功:', averageResponse.data);
    } catch (error) {
      console.error('✗ 平均分计算失败:', error.response ? error.response.data : error.message);
    }
    
    try {
      const distributionResponse = await axios.get(`${BASE_URL}${API_PREFIX}/analysis/distribution`);
      console.log('✓ 成绩分布统计成功:', Object.keys(distributionResponse.data.scoreDistribution).join(', '));
    } catch (error) {
      console.error('✗ 成绩分布统计失败:', error.response ? error.response.data : error.message);
    }
    
    try {
      const rankingsResponse = await axios.get(`${BASE_URL}${API_PREFIX}/analysis/rankings`);
      console.log('✓ 排名统计成功，学生数量:', rankingsResponse.data.rankings.length);
    } catch (error) {
      console.error('✗ 排名统计失败:', error.response ? error.response.data : error.message);
    }
    
    try {
      const recommendationsResponse = await axios.get(`${BASE_URL}${API_PREFIX}/analysis/recommendations`);
      console.log('✓ 学习建议生成成功，建议条数:', recommendationsResponse.data.recommendations.length);
    } catch (error) {
      console.error('✗ 学习建议生成失败:', error.response ? error.response.data : error.message);
    }
    
    // 新增：测试综合分析报告
    try {
      const reportResponse = await axios.get(`${BASE_URL}${API_PREFIX}/analysis/report`);
      console.log('✓ 综合分析报告生成成功，包含班级数量:', reportResponse.data.byClass.length);
    } catch (error) {
      console.error('✗ 综合分析报告生成失败:', error.response ? error.response.data : error.message);
    }
    
    // 9. 更新学生信息
    if (createdStudents.length > 0) {
      console.log('\n9. 更新学生信息...');
      const studentId = createdStudents[0]._id;
      const updatedData = { ...testStudents[0], score: 95 };
      try {
        const updateResponse = await axios.put(`${BASE_URL}${API_PREFIX}/students/${studentId}`, updatedData);
        console.log('✓ 学生信息更新成功:', updateResponse.data.name, '新分数:', updateResponse.data.score);
      } catch (error) {
        console.error('✗ 学生信息更新失败:', error.response ? error.response.data : error.message);
      }
    }
    
    // 10. 删除学生信息（只删除一个作为测试）
    if (createdStudents.length > 0) {
      console.log('\n10. 删除学生信息...');
      const studentId = createdStudents[0]._id;
      try {
        const deleteResponse = await axios.delete(`${BASE_URL}${API_PREFIX}/students/${studentId}`);
        console.log('✓ 学生信息删除成功:', deleteResponse.data.message);
      } catch (error) {
        console.error('✗ 学生信息删除失败:', error.response ? error.response.data : error.message);
      }
    }
    
    console.log('\n🎉 API测试完成！');
    
  } catch (error) {
    console.error('\n❌ API测试过程中出现错误:');
    if (error.response) {
      console.error('状态码:', error.response.status);
      console.error('响应数据:', error.response.data);
      console.error('请求路径:', error.response.config ? error.response.config.url : '未知');
    } else {
      console.error('错误信息:', error.message);
    }
  }
}

// 执行测试
testAPI();