const axios = require('axios');

// 测试分析报告接口
async function testAnalysisReport() {
  console.log('测试分析报告接口...\n');
  
  try {
    // 1. 先添加一些测试学生数据
    console.log('1. 添加测试学生数据...');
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
    
    const createdStudents = [];
    for (let i = 0; i < testStudents.length; i++) {
      try {
        const response = await axios.post('http://localhost:3001/api/students', testStudents[i]);
        createdStudents.push(response.data);
        console.log(`✓ 学生${i+1}创建成功: ${response.data.name}`);
      } catch (error) {
        console.log(`⚠ 学生${i+1}创建失败:`, error.response ? error.response.data : error.message);
      }
    }
    
    // 2. 测试分析接口
    console.log('\n2. 测试分析接口...');
    
    // 测试班级平均分
    try {
      const avgResponse = await axios.get('http://localhost:3001/api/analysis/average?className=计算机科学与技术1班');
      console.log('✓ 班级平均分接口测试成功:', avgResponse.data);
    } catch (error) {
      console.log('✗ 班级平均分接口测试失败:', error.response ? error.response.data : error.message);
    }
    
    // 测试成绩分布
    try {
      const distResponse = await axios.get('http://localhost:3001/api/analysis/distribution');
      console.log('✓ 成绩分布接口测试成功:', Object.keys(distResponse.data.scoreDistribution).join(', '));
    } catch (error) {
      console.log('✗ 成绩分布接口测试失败:', error.response ? error.response.data : error.message);
    }
    
    // 测试学生排名
    try {
      const rankResponse = await axios.get('http://localhost:3001/api/analysis/rankings');
      console.log('✓ 学生排名接口测试成功，学生数量:', rankResponse.data.rankings.length);
    } catch (error) {
      console.log('✗ 学生排名接口测试失败:', error.response ? error.response.data : error.message);
    }
    
    // 测试学习建议
    try {
      const recResponse = await axios.get('http://localhost:3001/api/analysis/recommendations');
      console.log('✓ 学习建议接口测试成功，建议条数:', recResponse.data.recommendations.length);
    } catch (error) {
      console.log('✗ 学习建议接口测试失败:', error.response ? error.response.data : error.message);
    }
    
    // 测试综合分析报告（重点测试）
    try {
      console.log('\n3. 重点测试综合分析报告接口...');
      const reportResponse = await axios.get('http://localhost:3001/api/analysis/report');
      console.log('✓ 综合分析报告接口测试成功:');
      console.log('  - 总体学生数量:', reportResponse.data.overall.studentCount);
      console.log('  - 总体平均分:', reportResponse.data.overall.averageScore);
      console.log('  - 班级数量:', reportResponse.data.byClass.length);
    } catch (error) {
      console.log('✗ 综合分析报告接口测试失败:');
      if (error.response) {
        console.log('  状态码:', error.response.status);
        console.log('  响应数据:', error.response.data);
      } else {
        console.log('  错误信息:', error.message);
      }
    }
    
    // 4. 清理测试数据
    console.log('\n4. 清理测试数据...');
    for (let i = 0; i < createdStudents.length; i++) {
      try {
        await axios.delete(`http://localhost:3001/api/students/${createdStudents[i]._id}`);
        console.log(`✓ 学生${createdStudents[i].name}数据清理成功`);
      } catch (error) {
        console.log(`✗ 学生${createdStudents[i].name}数据清理失败:`, error.response ? error.response.data : error.message);
      }
    }
    
    console.log('\n🎉 分析报告接口测试完成！');
    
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
testAnalysisReport();