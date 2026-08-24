import https from 'https';

const data = JSON.stringify({
  query: `query { matchedUser(username: "kishor-s") { submitStats: submitStatsGlobal { acSubmissionNum { difficulty count } } } }`
});

const options = {
  hostname: 'corsproxy.io',
  port: 443,
  path: '/?https://leetcode.com/graphql',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = https.request(options, res => {
  let body = '';
  res.on('data', d => body += d);
  res.on('end', () => console.log('corsproxy response:', body));
});

req.on('error', error => console.error(error));
req.write(data);
req.end();
