<template>
  <div class="student-table">
    <el-table :data="students" style="width: 100%" v-loading="loading">
      <el-table-column prop="name" label="姓名" width="120"></el-table-column>
      <el-table-column prop="studentId" label="学号" width="150"></el-table-column>
      <el-table-column prop="class" label="班级" width="200"></el-table-column>
      <el-table-column prop="score" label="成绩" width="100"></el-table-column>
      <el-table-column label="操作" width="200">
        <template #default="scope">
          <el-button size="small" @click="onView(scope.row)">查看</el-button>
          <el-button size="small" @click="onEdit(scope.row)">编辑</el-button>
          <el-button size="small" type="danger" @click="onDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
export default {
  name: 'StudentTable',
  props: {
    students: {
      type: Array,
      default: () => []
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  emits: ['view', 'edit', 'delete'],
  methods: {
    onView(row) {
      this.$emit('view', row)
    },
    onEdit(row) {
      this.$emit('edit', row)
    },
    onDelete(row) {
      this.$emit('delete', row)
    }
  }
}
</script>

<style scoped>
.student-table {
  margin-top: 20px;
}
</style>