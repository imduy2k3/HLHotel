const http = require('http');

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/room-types',
  method: 'GET'
};

const req = http.request(options, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    if (res.statusCode === 200) {
      try {
        const result = JSON.parse(data);
        console.log('Room types with images:');
        result.roomTypes.forEach((rt, index) => {
          console.log(`${index + 1}. ID: ${rt.id}, Name: ${rt.name}, Images: ${JSON.stringify(rt.images)}`);
        });
      } catch (error) {
        console.log('Error:', error.message);
      }
    }
  });
});

req.end();
