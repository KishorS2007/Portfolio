const https = require('https');

function testAPI(url) {
  https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => console.log(`${url} => ${res.statusCode}: ${data.substring(0, 100)}`));
  }).on('error', (err) => console.log(`${url} => ERROR: ${err.message}`));
}

testAPI('https://alfa-leetcode-api.onrender.com/kishor-s/solved');
testAPI('https://leetcode-stats-api.herokuapp.com/kishor-s');
testAPI('https://leetcode-api-faisalshohag.vercel.app/kishor-s');
