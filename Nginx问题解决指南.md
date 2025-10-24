# Nginx 问题解决指南

## 问题描述
访问 http://localhost 显示的是默认的 Nginx 欢迎页面，而不是学生信息管理系统。

## 问题原因
Nginx 正在运行，但使用的是默认配置文件，而不是我们为学生信息管理系统创建的 [nginx-student-info.conf](file:///d:/综合实战项目作业2/7/AI%20辅助的学生信息管理系统/nginx-student-info.conf) 配置文件。

## 解决方案

### 方案一：替换默认配置文件（推荐）

1. 找到 Nginx 安装目录，通常在 `C:\nginx` 或 `C:\Program Files\nginx`
2. 备份原始配置文件：
   ```bash
   copy "C:\nginx\conf\nginx.conf" "C:\nginx\conf\nginx.conf.backup"
   ```
3. 将我们的配置文件复制为默认配置文件：
   ```bash
   copy "D:\综合实战项目作业2\7\AI 辅助的学生信息管理系统\nginx-student-info.conf" "C:\nginx\conf\nginx.conf"
   ```

### 方案二：指定配置文件启动 Nginx

1. 停止当前运行的 Nginx 服务：
   ```bash
   # 如果 Nginx 已添加到系统 PATH
   nginx -s stop
   
   # 或者使用任务管理器结束 nginx 进程
   ```

2. 使用我们的配置文件启动 Nginx：
   ```bash
   # 进入 Nginx 安装目录
   cd C:\nginx
   
   # 使用指定配置文件启动
   nginx.exe -c "D:/综合实战项目作业2/7/AI 辅助的学生信息管理系统/nginx-student-info.conf"
   ```

### 方案三：修改 Nginx 安装目录中的配置文件

1. 找到 Nginx 安装目录中的 conf/nginx.conf 文件
2. 用我们的配置内容替换其内容：
   ```nginx
   # 将 nginx-student-info.conf 的内容复制到 conf/nginx.conf
   ```

## 验证步骤

1. 重启 Nginx 后，访问 http://localhost
2. 应该能看到学生信息管理系统的前端页面
3. 访问 http://localhost/api/students 测试 API 是否正常工作

## 常见问题

### 1. 端口被占用
如果 80 端口被占用，可以在 nginx-student-info.conf 中修改监听端口：
```nginx
server {
    listen       8080;  # 改为其他端口
    server_name  localhost;
    # ... 其他配置
}
```

### 2. 权限问题
在 Windows 上，可能需要以管理员身份运行命令提示符或 PowerShell 来操作 Nginx。

### 3. 路径问题
确保配置文件中的路径正确无误：
```nginx
root   "D:/综合实战项目作业2/7/AI 辅助的学生信息管理系统/frontend/dist";
```

## 服务管理命令

### Windows 系统

1. 启动 Nginx：
   ```bash
   nginx.exe
   # 或指定配置文件
   nginx.exe -c "D:/综合实战项目作业2/7/AI 辅助的学生信息管理系统/nginx-student-info.conf"
   ```

2. 重新加载配置（不重启服务）：
   ```bash
   nginx.exe -s reload
   ```

3. 停止 Nginx：
   ```bash
   nginx.exe -s stop    # 快速停止
   nginx.exe -s quit    # 优雅停止
   ```

4. 检查 Nginx 进程：
   ```bash
   tasklist /fi "imagename eq nginx.exe"
   ```

## 完整部署检查清单

- [ ] MongoDB 数据库正在运行
- [ ] 后端服务已启动（端口 3001）
- [ ] 前端已构建完成（[frontend/dist](file:///d:/综合实战项目作业2/7/AI%20辅助的学生信息管理系统/frontend/dist) 目录包含文件）
- [ ] Nginx 使用正确的配置文件
- [ ] Nginx 正在运行
- [ ] 访问 http://localhost 显示学生信息管理系统
- [ ] 访问 http://localhost/api/students 能获取数据