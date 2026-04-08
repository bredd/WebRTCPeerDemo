// Install first: npm install multicast-dns
const mdns = require('multicast-dns')();

// Query for all HTTP services on the local network
// Common service types: _http._tcp.local, _printer._tcp.local, _ssh._tcp.local
mdns.query({
  questions: [{
    name: '372d81cd-1d64-4f65-b90e-84b1ea841330.local',
    type: 'PTR'
  }]
});

// Listen for responses
mdns.on('response', (response) => {
  console.log('--- mDNS Response ---');
  response.answers.forEach((answer) => {
    console.log(`Name: ${answer.name}`);
    console.log(`Type: ${answer.type}`);
    console.log(`Data:`, answer.data);
    console.log('---------------------');
  });
});

// Optional: handle errors
mdns.on('error', (err) => {
  console.error('mDNS Error:', err);
});
