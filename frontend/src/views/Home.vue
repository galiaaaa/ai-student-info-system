<template>
  <div class="home">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>欢迎使用AI辅助的学生信息管理系统</span>
        </div>
      </template>
      
      <div class="welcome-content">
        <p>本系统提供以下功能：</p>
        <ul>
          <li>学生信息录入、查询、修改、删除</li>
          <li>按班级/成绩筛选学生信息</li>
          <li>AI辅助生成学生成绩分析报告</li>
          <li>成绩排名和学习建议</li>
        </ul>
        
        <div class="actions">
          <el-button type="primary" @click="goToStudentList">查看学生列表</el-button>
          <el-button type="success" @click="goToAnalysis">查看分析报告</el-button>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'Home',
  methods: {
    goToStudentList() {
      this.$router.push('/students');
    },
    goToAnalysis() {
      this.$router.push('/analysis');
    }
  }
}
</script>

<style scoped>
.welcome-content {
  text-align: left;
  padding: 20px;
}

.welcome-content ul {
  font-size: 16px;
  line-height: 2;
}

.actions {
  margin-top: 30px;
  text-align: center;
}

.actions .el-button {
  margin: 0 10px;
}
</style>