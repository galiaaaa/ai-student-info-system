<template>
  <div class="student-detail">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>学生信息详情</span>
          <div>
            <el-button @click="goBack">返回</el-button>
            <el-button type="primary" @click="goToEdit">编辑</el-button>
          </div>
        </div>
      </template>
      
      <el-descriptions :column="1" border>
        <el-descriptions-item label="姓名">{{ student.name }}</el-descriptions-item>
        <el-descriptions-item label="学号">{{ student.studentId }}</el-descriptions-item>
        <el-descriptions-item label="班级">{{ student.class }}</el-descriptions-item>
        <el-descriptions-item label="成绩">{{ student.score }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ formatDate(student.createdAt) }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ formatDate(student.updatedAt) }}</el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'StudentDetail',
  props: {
    id: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      student: {}
    }
  },
  mounted() {
    this.fetchStudent()
  },
  methods: {
    async fetchStudent() {
      try {
        const response = await axios.get(`/api/students/${this.id}`)
        this.student = response.data
      } catch (error) {
        console.error('获取学生信息失败:', error)
        this.$message.error('获取学生信息失败')
      }
    },
    
    goBack() {
      this.$router.push('/')
    },
    
    goToEdit() {
      this.$router.push(`/students/${this.id}/edit`)
    },
    
    formatDate(dateString) {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleString('zh-CN')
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
</style>