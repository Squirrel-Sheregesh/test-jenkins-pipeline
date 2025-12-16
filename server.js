const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ message: 'Jenkins CI/CD работает!', build: process.env.BUILD_NUMBER });
});

app.listen(port, () => {
  console.log(`Server on port ${port}`);
});
