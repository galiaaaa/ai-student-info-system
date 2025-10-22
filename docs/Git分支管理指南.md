# Git分支管理指南

## 分支创建

### 创建功能分支
```bash
# 创建并切换到前端开发分支
git checkout -b feature/frontend

# 创建并切换到后端开发分支
git checkout -b feature/backend
```

### 查看分支
```bash
# 查看所有分支
git branch

# 查看所有远程分支
git branch -r

# 查看所有分支（包括远程分支）
git branch -a
```

## 分支开发流程

### 1. 在功能分支上开发
```bash
# 切换到前端分支
git checkout feature/frontend

# 进行开发工作
# ... 编写代码 ...

# 添加修改到暂存区
git add .

# 提交修改
git commit -m "完成学生列表查询功能"
```

### 2. 优化提交信息
良好的提交信息应该：
- 简洁明了
- 使用祈使句
- 说明"做什么"而不是"怎么做"
- 首字母小写

示例：
```
完成学生列表查询功能
实现按学号精确查询学生功能
修复学生信息编辑页面的表单验证问题
优化成绩分析算法性能
```

## 分支合并

### 合并到主分支
```bash
# 切换到主分支
git checkout master

# 合并功能分支
git merge feature/frontend
```

### 解决合并冲突

当出现冲突时，Git会在冲突文件中插入冲突标记：

```javascript
<<<<<<< HEAD
// 主分支版本的代码
function filterStudents() {
  // 主分支的实现
}
=======
// 功能分支版本的代码
function filterStudents() {
  // 功能分支的实现
}
>>>>>>> feature/frontend
```

解决冲突的步骤：
1. 手动编辑冲突文件，选择保留的代码
2. 删除冲突标记（<<<<<<< ======= >>>>>>>）
3. 添加解决后的文件到暂存区
4. 提交合并

```bash
# 编辑冲突文件后
git add conflicted-file.js
git commit -m "解决合并冲突：整合学生筛选功能"
```

## 分支管理最佳实践

### 1. 分支命名规范
- `feature/*` - 功能开发分支
- `bugfix/*` - Bug修复分支
- `hotfix/*` - 紧急修复分支
- `release/*` - 发布分支

### 2. 提交信息规范
使用以下格式：
```
<类型>(<可选的作用域>): <描述>

[可选的正文]

[可选的脚注]
```

类型包括：
- feat: 新功能
- fix: 修复bug
- docs: 文档更新
- style: 代码格式调整
- refactor: 代码重构
- test: 测试相关
- chore: 构建过程或辅助工具的变动

### 3. 分支生命周期管理
```bash
# 删除已合并的功能分支
git branch -d feature/frontend

# 强制删除未合并的分支（谨慎使用）
git branch -D feature/frontend
```

## 常见问题及解决方案

### 1. 合并冲突
**问题**：两个分支修改了同一文件的同一部分
**解决方案**：
- 使用AI工具分析冲突代码差异
- 理解双方修改意图
- 选择性保留或整合修改

### 2. 分支过期
**问题**：功能分支基于较旧的主分支创建
**解决方案**：
```bash
# 在功能分支上更新主分支代码
git checkout feature/frontend
git merge master
# 或使用 rebase
git rebase master
```

### 3. 提交信息不规范
**问题**：提交信息模糊或不一致
**解决方案**：
- 使用AI工具优化提交信息
- 制定团队提交规范
- 使用commit template

## AI辅助分支管理

### 1. 提交信息优化
使用AI工具生成清晰简洁的提交信息：
```
输入：实现了学生信息的增删改查功能，包括前端页面和后端接口
输出：feat: 完成学生信息管理功能（增删改查）
```

### 2. 冲突解决建议
当出现代码冲突时，可以将冲突部分提供给AI工具：
```
输入：以下代码在合并时出现冲突，请给出解决方案
<<<<<<< HEAD
function calculateAverage(scores) {
  return scores.reduce((a, b) => a + b) / scores.length;
}
=======
function calculateAverage(scores) {
  if (scores.length === 0) return 0;
  return scores.reduce((a, b) => a + b, 0) / scores.length;
}
>>>>>>> feature/analysis
输出：建议采用第二个版本，因为它处理了空数组的情况，更加健壮。
```

### 3. 分支策略建议
根据项目特点，AI可以推荐合适的分支管理策略：
- Git Flow：适用于版本发布严格的项目
- GitHub Flow：适用于持续部署的项目
- GitLab Flow：适用于环境分支的项目