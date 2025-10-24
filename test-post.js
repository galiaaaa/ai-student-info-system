const axios = require('axios');

const data = {
  name: "李四",
  studentId: "2021007",
  class: "计算机科学与技术2班",
  score: 90
};

axios.post('http://localhost:3001/api/students', data)
  .then(response => {
    console.log('Response:', response.data);
  })
  .catch(error => {
    console.error('Error:', error.response ? error.response.data : error.message);
  });