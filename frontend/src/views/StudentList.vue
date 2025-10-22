<template>
  <div class="student-list">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>学生信息列表</span>
          <el-button type="primary" @click="goToCreate">新增学生</el-button>
        </div>
      </template>
      
      <!-- 筛选条件 -->
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="姓名">
          <el-input v-model="filterForm.name" placeholder="请输入姓名"></el-input>
        </el-form-item>
        <el-form-item label="班级">
          <el-input v-model="filterForm.class" placeholder="请输入班级"></el-input>
        </el-form-item>
        <el-form-item label="成绩区间">
          <el-input v-model="filterForm.minScore" placeholder="最低分" style="width: 100px;"></el-input>
          -
          <el-input v-model="filterForm.maxScore" placeholder="最高分" style="width: 100px;"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="filterStudents">查询</el-button>
          <el-button @click="resetFilter">重置</el-button>
        </el-form-item>
      </el-form>
      
      <!-- 学生列表 -->
      <el-table :data="students" style="width: 100%" v-loading="loading">
        <el-table-column prop="name" label="姓名" width="120"></el-table-column>
        <el-table-column prop="studentId" label="学号" width="150"></el-table-column>
        <el-table-column prop="class" label="班级" width="200"></el-table-column>
        <el-table-column prop="score" label="成绩" width="100"></el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="small" @click="viewDetail(scope.row)">查看</el-button>
            <el-button size="small" @click="editStudent(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="deleteStudent(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'StudentList',
  data() {
    return {
      students: [],
      loading: false,
      filterForm: {
        name: '',
        class: '',
        minScore: '',
        maxScore: ''
      }
    }
  },
  mounted() {
    this.fetchStudents()
  },
  methods: {
    async fetchStudents() {
      this.loading = true
      try {
        const response = await axios.get('/api/students')
        this.students = response.data
      } catch (error) {
        console.error('获取学生列表失败:', error)
        this.$message.error('获取学生列表失败')
      } finally {
        this.loading = false
      }
    },
    
    async filterStudents() {
      this.loading = true
      try {
        const params = {}
        if (this.filterForm.name) params.name = this.filterForm.name
        if (this.filterForm.class) params.class = this.filterForm.class
        if (this.filterForm.minScore) params.minScore = this.filterForm.minScore
        if (this.filterForm.maxScore) params.maxScore = this.filterForm.maxScore
        
        const response = await axios.get('/api/students/filter', { params })
        this.students = response.data
      } catch (error) {
        console.error('筛选学生列表失败:', error)
        this.$message.error('筛选学生列表失败')
      } finally {
        this.loading = false
      }
    },
    
    resetFilter() {
      this.filterForm = {
        name: '',
        class: '',
        minScore: '',
        maxScore: ''
      }
      this.fetchStudents()
    },
    
    goToCreate() {
      this.$router.push('/students/new')
    },
    
    viewDetail(row) {
      this.$router.push(`/students/${row._id}`)
    },
    
    editStudent(row) {
      this.$router.push(`/students/${row._id}/edit`)
    },
    
    deleteStudent(row) {
      this.$confirm('此操作将永久删除该学生信息, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await axios.delete(`/api/students/${row._id}`)
          this.$message.success('删除成功')
          this.fetchStudents()
        } catch (error) {
          console.error('删除学生失败:', error)
          this.$message.error('删除学生失败')
        }
      }).catch(() => {
        this.$message.info('已取消删除')
      })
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
</style>