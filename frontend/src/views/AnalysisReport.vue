<template>
  <div class="analysis-report">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>成绩分析报告</span>
        </div>
      </template>
      
      <!-- 筛选条件 -->
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="班级">
          <el-input v-model="filterForm.class" placeholder="请输入班级"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="generateReport">生成报告</el-button>
          <el-button @click="resetFilter">重置</el-button>
        </el-form-item>
      </el-form>
      
      <!-- 报告内容 -->
      <div v-if="reportData" class="report-content">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-card class="stat-card">
              <div class="stat-item">
                <h3>班级平均分</h3>
                <p class="stat-value">{{ reportData.averageScore }}</p>
                <p>学生人数: {{ reportData.studentCount }}</p>
              </div>
            </el-card>
          </el-col>
          
          <el-col :span="12">
            <el-card class="stat-card">
              <div class="stat-item">
                <h3>成绩分布</h3>
                <ul>
                  <li v-for="(count, range) in reportData.scoreDistribution" :key="range">
                    {{ getRangeLabel(range) }}: {{ count }}人
                  </li>
                </ul>
              </div>
            </el-card>
          </el-col>
        </el-row>
        
        <!-- 学习建议 -->
        <el-card class="recommendations-card">
          <template #header>
            <div class="card-header">
              <span>学习建议</span>
            </div>
          </template>
          <ul>
            <li v-for="(recommendation, index) in reportData.recommendations" :key="index">
              {{ recommendation }}
            </li>
          </ul>
        </el-card>
        
        <!-- 排名列表 -->
        <el-card class="rankings-card">
          <template #header>
            <div class="card-header">
              <span>学生排名</span>
            </div>
          </template>
          <el-table :data="reportData.rankings" style="width: 100%">
            <el-table-column prop="rank" label="排名" width="80"></el-table-column>
            <el-table-column prop="name" label="姓名" width="120"></el-table-column>
            <el-table-column prop="studentId" label="学号" width="150"></el-table-column>
            <el-table-column prop="class" label="班级" width="200"></el-table-column>
            <el-table-column prop="score" label="成绩" width="100"></el-table-column>
          </el-table>
        </el-card>
      </div>
    </el-card>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'AnalysisReport',
  data() {
    return {
      filterForm: {
        class: ''
      },
      reportData: null
    }
  },
  methods: {
    async generateReport() {
      try {
        // 获取平均分
        const averageResponse = await axios.get('/api/analysis/average', {
          params: { className: this.filterForm.class || undefined }
        });
        
        // 获取成绩分布
        const distributionResponse = await axios.get('/api/analysis/distribution', {
          params: { className: this.filterForm.class || undefined }
        });
        
        // 获取排名
        const rankingsResponse = await axios.get('/api/analysis/rankings', {
          params: { className: this.filterForm.class || undefined }
        });
        
        // 获取学习建议
        const recommendationsResponse = await axios.get('/api/analysis/recommendations', {
          params: { className: this.filterForm.class || undefined }
        });
        
        // 合并数据
        this.reportData = {
          averageScore: averageResponse.data.averageScore,
          studentCount: averageResponse.data.studentCount,
          scoreDistribution: distributionResponse.data.scoreDistribution,
          rankings: rankingsResponse.data.rankings,
          recommendations: recommendationsResponse.data.recommendations
        };
        
        this.$message.success('报告生成成功');
      } catch (error) {
        console.error('生成报告失败:', error);
        this.$message.error('生成报告失败: ' + (error.response?.data?.message || error.message));
      }
    },
    
    resetFilter() {
      this.filterForm = { class: '' };
      this.reportData = null;
    },
    
    getRangeLabel(range) {
      switch(range) {
        case '90-100': return '90-100分';
        case '80-89': return '80-89分';
        case '70-79': return '70-79分';
        case '60-69': return '60-69分';
        case 'below60': return '60分以下';
        default: return range;
      }
    }
  }
}
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.filter-form {
  margin-bottom: 20px;
  padding: 20px;
  background-color: #f5f5f5;
  border-radius: 4px;
}

.stat-card {
  margin-bottom: 20px;
}

.stat-item {
  text-align: center;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #409EFF;
}

.recommendations-card {
  margin-bottom: 20px;
}

.rankings-card {
  margin-bottom: 20px;
}
</style>