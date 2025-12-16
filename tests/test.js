const request = require('request');
request('http://localhost:3000/', (error, response, body) => {
  if (!error && response.statusCode === 200) {
    console.log('Test PASSED');
    process.exit(0);
  } else {
    console.log('Test FAILED');
    process.exit(1);
  }
});
