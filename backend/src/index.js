const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

/* 1. 中间件 */
app.use(cors());
app.use(express.json({ limit: '10mb' }));        // 代替 bodyParser
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

/* 2. 请求日志中间件 */
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

/* 3. 编码 */
app.use((req, res, next) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  next();
});

/* 4. 连接 MongoDB */
mongoose
  .connect('mongodb://localhost:27017/studentInfoManagement', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// 监听 MongoDB 连接事件
mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected!');
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});

// 重连 MongoDB
const connectDB = () => {
  mongoose.connect('mongodb://localhost:27017/studentInfoManagement', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
};

// 每隔5秒尝试重连
setInterval(() => {
  if (mongoose.connection.readyState !== 1) {
    connectDB();
  }
}, 5000);

/* 5. 路由 */
app.get('/', (req, res) => {
  console.log('访问根路径');
  res.json({ message: '欢迎使用AI辅助的学生信息管理系统API' });
});

/* 6. 挂载路由（保持你原来的习惯，路径统一加 /api）*/
app.use('/api/students', require('./routes/students'));   // 这里已经是 /api/students
app.use('/api/analysis', require('./routes/analysis'));

/* 7. 404 错误处理（必须放在所有路由之后）*/
app.use((req, res) => {
  console.log(`404 Error: ${req.method} ${req.originalUrl}`);
  res.status(404).json({ message: '接口不存在', path: req.originalUrl });
});

/* 8. 错误处理 */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: '服务器内部错误' });
});

app.listen(PORT, '0.0.0.0', () => console.log(`🚀 Server ready → http://localhost:${PORT}`));