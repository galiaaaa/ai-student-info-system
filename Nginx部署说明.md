# Nginx 部署说明

## 项目概述
本项目是一个AI辅助的学生信息管理系统，采用前后端分离架构：
- 前端：Vue 3 + Vite + Element Plus
- 后端：Node.js + Express + MongoDB

## 部署环境要求
1. Nginx服务器
2. Node.js环境
3. MongoDB数据库

## Nginx安装（Windows环境）

### 1. 下载Nginx
访问[Nginx官网](http://nginx.org/en/download.html)下载Windows版本的Nginx。

### 2. 安装Nginx
1. 将下载的Nginx压缩包解压到指定目录，例如：`C:\nginx`
2. 确保目录结构如下：
   ```
   C:\nginx\
   ├── conf\
   ├── html\
   ├── logs\
   ├── nginx.exe
   └── ...
   ```

### 3. 配置环境变量（可选）
将Nginx安装目录添加到系统的PATH环境变量中，方便在任意位置使用nginx命令。

## 部署步骤

### 1. 构建前端项目
```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 构建生产环境代码
npm run build
```

构建完成后，会在[frontend/dist](file:///d:/综合实战项目作业2/7/AI%20辅助的学生信息管理系统/frontend/dist)目录下生成静态文件。

### 2. 启动后端服务
```bash
# 进入后端目录
cd backend

# 安装依赖
npm install

# 启动服务
npm start
```

后端服务将运行在 `http://localhost:3001`

### 3. 配置Nginx

#### 3.1 复制配置文件
我们提供了两个配置文件供选择：
1. [nginx-student-info.conf](file:///d:/综合实战项目作业2/7/AI%20辅助的学生信息管理系统/nginx-student-info.conf) - 完整版配置，包含日志等高级配置
2. [nginx-simple.conf](file:///d:/综合实战项目作业2/7/AI%20辅助的学生信息管理系统/nginx-simple.conf) - 简化版配置，适合初学者使用

将任一配置文件复制到Nginx安装目录的[conf](file:///d:/综合实战项目作业2/7/AI%20辅助的学生信息管理系统/backend/node_modules/mongoose/lib/drivers/SPEC.md)子目录下，并重命名为`nginx.conf`：

```bash
# 复制简化版配置文件（Windows命令）
copy "D:\综合实战项目作业2\7\AI 辅助的学生信息管理系统\nginx-simple.conf" "C:\nginx\conf\nginx.conf"
```

或者直接修改Nginx安装目录下的[conf/nginx.conf](file:///d:/综合实战项目作业2/7/AI%20辅助的学生信息管理系统/conf/nginx.conf)文件，将我们提供的配置内容替换原有内容。

#### 3.2 修改配置文件路径
编辑 [nginx-student-info.conf](file:///d:/综合实战项目作业2/7/AI%20辅助的学生信息管理系统/nginx-student-info.conf) 文件，确保以下路径正确：

```nginx
# 前端静态资源路径
root   "D:/综合实战项目作业2/7/AI 辅助的学生信息管理系统/frontend/dist";

# 错误页面路径
root   "D:/综合实战项目作业2/7/AI 辅助的学生信息管理系统/frontend/dist";
```

请根据实际部署环境修改路径。

#### 3.3 启动Nginx
```bash
# 进入Nginx安装目录
cd C:\nginx

# 启动Nginx
nginx.exe
```

或者使用指定配置文件启动Nginx：
```bash
# 使用指定配置文件启动Nginx
nginx.exe -c D:/综合实战项目作业2/7/AI 辅助的学生信息管理系统/nginx-student-info.conf
```

### 4. 访问应用
启动成功后，通过以下地址访问应用：
- 地址：`http://localhost:8080`

## 配置说明

### 静态资源托管
```nginx
location / {
    root   "D:/综合实战项目作业2/7/AI 辅助的学生信息管理系统/frontend/dist";
    index  index.html index.htm;
    try_files $uri $uri/ /index.html;
}
```
该配置将所有非API请求指向前端构建后的静态文件目录。

### 反向代理
```nginx
location /api/ {
    proxy_pass http://localhost:3001/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```
该配置将所有以`/api/`开头的请求转发到后端服务。

## 测试验证

### 1. 静态资源访问测试
访问 `http://localhost:8080` 应该能正常显示前端页面。

### 2. API接口测试
访问 `http://localhost:8080/api/students` 应该能获取到学生数据。

### 3. 功能测试
确保以下功能正常：
- 学生信息的增删改查
- AI辅助分析功能
- 页面跳转和路由功能

### 4. Nginx状态检查
```bash
# 检查Nginx进程
tasklist /fi "imagename eq nginx.exe"

# 重新加载Nginx配置（不重启服务）
nginx.exe -s reload

# 停止Nginx
nginx.exe -s stop
```

## 常见问题

### 1. 404错误
检查Nginx配置文件中的路径是否正确，确保[frontend/dist](file:///d:/综合实战项目作业2/7/AI%20辅助的学生信息管理系统/frontend/dist)目录存在且包含构建后的文件。

### 2. API接口无法访问
检查后端服务是否正常运行在3001端口，检查Nginx反向代理配置是否正确。

### 3. 跨域问题
Nginx反向代理配置已解决跨域问题，如仍有问题请检查请求头设置。

### 4. 端口被占用
如果8080端口被占用，可以修改Nginx配置文件中的监听端口：
```nginx
server {
    listen       8081;  # 修改为其他端口
    server_name  localhost;
    # ... 其他配置
}
```

## 停止服务

### 停止Nginx
```bash
# 平滑停止Nginx
nginx.exe -s quit

# 强制停止Nginx
nginx.exe -s stop
```

### 停止后端服务
在后端服务运行的终端中按 `Ctrl + C` 停止服务。