import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import StudentList from '../views/StudentList.vue'
import StudentForm from '../views/StudentForm.vue'
import StudentDetail from '../views/StudentDetail.vue'
import AnalysisReport from '../views/AnalysisReport.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/students',
    name: 'StudentList',
    component: StudentList
  },
  {
    path: '/students/new',
    name: 'StudentCreate',
    component: StudentForm
  },
  {
    path: '/students/:id/edit',
    name: 'StudentEdit',
    component: StudentForm,
    props: true
  },
  {
    path: '/students/:id',
    name: 'StudentDetail',
    component: StudentDetail,
    props: true
  },
  {
    path: '/analysis',
    name: 'AnalysisReport',
    component: AnalysisReport
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router