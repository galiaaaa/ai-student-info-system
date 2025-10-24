const http = require('http');

const data = JSON.stringify({
  name: "王五",
  studentId: "2021008",
  class: "计算机科学与技术3班",
  score: 92
});

const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/students',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = http.request(options, (res) => {
  let responseData = '';

  res.on('data', (chunk) => {
    responseData += chunk;
  });

  res.on('end', () => {
    console.log('Response:', responseData);
  });
});

req.on('error', (error) => {
  console.error('Error:', error.message);
});

req.write(data);
req.end();