# 学生ID查询说明

## 两种不同的ID概念

在本系统中，存在两种不同的ID概念：

1. **MongoDB ObjectId**：数据库自动生成的唯一标识符，长度为24个字符，用于系统内部标识学生记录
2. **学号(studentId)**：用户自定义的学生编号，如"2021001"，用于业务层面标识学生

## 查询方式

### 1. 根据MongoDB ObjectId查询
```
GET http://localhost:3001/api/students/{id}
```
示例：
```
GET http://localhost:3001/api/students/507f1f77bcf86cd799439011
```

### 2. 根据学号(studentId)查询
```
GET http://localhost:3001/api/students/studentId/{studentId}
```
示例：
```
GET http://localhost:3001/api/students/studentId/2021001
```

## 查询失败的常见原因及解决方案

### 1. 学生不存在
**问题**：查询的学号在数据库中没有对应的记录
**解决方案**：
- 确认学号是否正确
- 先添加该学号的学生记录
- 使用`GET http://localhost:3001/api/students`查看所有学生记录

### 2. 学号格式问题
**问题**：学号包含特殊字符或空格
**解决方案**：
- 确保学号不包含空格
- URL编码特殊字符

### 3. 数据库连接问题
**问题**：MongoDB连接断开导致查询失败
**解决方案**：
- 检查MongoDB服务是否正常运行
- 查看后端控制台是否有连接错误信息

### 4. 网络或服务问题
**问题**：后端服务未启动或端口被占用
**解决方案**：
- 确认后端服务是否正常启动
- 检查端口3001是否被占用

## 测试方法

### 使用测试脚本验证
运行以下命令测试学生ID查询功能：
```bash
node test-student-id-query.js
```

### 使用Postman测试
1. 打开Postman
2. 创建GET请求
3. 输入URL：`http://localhost:3001/api/students/studentId/2021001`
4. 点击"Send"按钮

### 使用curl命令测试
```bash
curl http://localhost:3001/api/students/studentId/2021001
```

## 调试技巧

### 1. 查看后端日志
后端服务会输出详细的日志信息，包括：
- 请求时间戳
- 请求方法和路径
- 查询结果
- 错误信息

### 2. 验证数据是否存在
通过以下方式验证学生数据是否存在：
```bash
# 获取所有学生
curl http://localhost:3001/api/students
```

### 3. 检查学号是否正确
确保查询的学号与数据库中的记录完全一致，包括大小写和空格。

通过以上说明和方法，应该能够解决学生ID查询失败的问题。如果问题仍然存在，请查看后端控制台的详细日志信息以进一步排查问题。