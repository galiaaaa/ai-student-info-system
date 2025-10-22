<template>
  <div class="student-form">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>{{ isEdit ? '编辑学生信息' : '新增学生信息' }}</span>
        </div>
      </template>
      
      <el-form :model="studentForm" :rules="rules" ref="studentForm" label-width="100px">
        <el-form-item label="姓名" prop="name">
          <el-input v-model="studentForm.name" placeholder="请输入姓名"></el-input>
        </el-form-item>
        
        <el-form-item label="学号" prop="studentId">
          <el-input v-model="studentForm.studentId" placeholder="请输入学号" :disabled="isEdit"></el-input>
        </el-form-item>
        
        <el-form-item label="班级" prop="class">
          <el-input v-model="studentForm.class" placeholder="请输入班级"></el-input>
        </el-form-item>
        
        <el-form-item label="成绩" prop="score">
          <el-input-number v-model="studentForm.score" :min="0" :max="100" placeholder="请输入成绩"></el-input-number>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="submitForm">保存</el-button>
          <el-button @click="resetForm">重置</el-button>
          <el-button @click="goBack">返回</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'StudentForm',
  props: {
    id: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      isEdit: false,
      studentForm: {
        name: '',
        studentId: '',
        class: '',
        score: 0
      },
      rules: {
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' }
        ],
        studentId: [
          { required: true, message: '请输入学号', trigger: 'blur' }
        ],
        class: [
          { required: true, message: '请输入班级', trigger: 'blur' }
        ],
        score: [
          { required: true, message: '请输入成绩', trigger: 'blur' }
        ]
      }
    }
  },
  mounted() {
    if (this.id) {
      this.isEdit = true
      this.fetchStudent()
    }
  },
  methods: {
    async fetchStudent() {
      try {
        const response = await axios.get(`/api/students/${this.id}`)
        this.studentForm = response.data
      } catch (error) {
        console.error('获取学生信息失败:', error)
        this.$message.error('获取学生信息失败')
      }
    },
    
    submitForm() {
      this.$refs.studentForm.validate(async (valid) => {
        if (valid) {
          try {
            if (this.isEdit) {
              // 更新学生信息
              await axios.put(`/api/students/${this.id}`, this.studentForm)
              this.$message.success('更新成功')
            } else {
              // 创建学生信息
              await axios.post('/api/students', this.studentForm)
              this.$message.success('创建成功')
            }
            this.$router.push('/')
          } catch (error) {
            console.error('保存失败:', error)
            this.$message.error('保存失败: ' + (error.response?.data?.message || error.message))
          }
        } else {
          console.log('表单验证失败')
          this.$message.error('请填写完整信息')
          return false
        }
      })
    },
    
    resetForm() {
      this.$refs.studentForm.resetFields()
    },
    
    goBack() {
      this.$router.push('/')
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