# AI辅助的学生信息管理系统

## 项目简介

本项目是一个AI辅助的学生信息管理系统，具备以下核心功能：
- 学生信息录入（姓名、学号、班级、成绩）
- 学生信息查询、修改、删除
- 支持按班级/成绩筛选
- AI辅助生成学生成绩分析报告（如平均分、排名建议）

## 技术栈

### 前端
- Vue.js 3 + Vite
- Element Plus UI库
- Axios
- Vue Router

### 后端
- Node.js + Express
- MongoDB + Mongoose
- RESTful API

### AI辅助
- JavaScript/Node.js（模拟AI逻辑）
- 统计分析算法
- 数据可视化

## 项目结构

```
.
├── frontend          # 前端代码
│   ├── public        # 静态资源
│   ├── src           # 源代码
│   │   ├── views     # 页面组件
│   │   ├── router    # 路由配置
│   │   └── main.js   # 入口文件
│   ├── package.json  # 前端依赖配置
│   └── vite.config.js # Vite配置
├── backend           # 后端代码
│   ├── src           # 源代码
│   │   ├── models    # 数据模型
│   │   ├── controllers # 控制器
│   │   ├── routes    # 路由
│   │   └── index.js  # 入口文件
│   └── package.json  # 后端依赖配置
├── docs              # 文档
│   ├── design        # 设计文档
│   └── Git分支管理指南.md # Git分支管理指南
└── 需求拆解文档.md    # 需求分析文档
```

## 开发计划

### 阶段一：需求拆解与Git初始化
- [x] 完成需求分析
- [x] 初始化Git仓库
- [x] 创建项目目录结构

### 阶段二：基础功能开发
- [x] 搭建前后端基础框架
- [x] 实现学生信息管理功能
- [x] 实现查询与筛选功能

### 阶段三：AI辅助功能开发
- [ ] 实现成绩分析功能
- [ ] 实现排名建议功能
- [ ] 实现报告生成功能

### 阶段四：测试与优化
- [ ] 单元测试
- [ ] 集成测试
- [ ] 用户验收测试
- [ ] 性能优化

## Git分支管理

本项目采用功能分支开发模式：

### 分支创建
```bash
# 创建前端开发分支
git checkout -b feature/frontend

# 创建后端开发分支
git checkout -b feature/backend
```

### 分支合并
```bash
# 切换到主分支
git checkout master

# 合并前端分支
git merge feature/frontend

# 合并后端分支
git merge feature/backend
```

详细分支管理指南请参考 [Git分支管理指南](docs/Git分支管理指南.md)

## 项目运行说明

### 后端运行
```bash
cd backend
npm install
npm start
```

### 前端运行
```bash
cd frontend
npm install
npm run dev
```

### 访问项目
- 前端地址：http://localhost:3000
- 后端API地址：http://localhost:3001

### 数据库配置
确保MongoDB服务已启动，默认连接地址：mongodb://localhost:27017/studentInfoManagement