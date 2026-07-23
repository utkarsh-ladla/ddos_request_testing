import autocannon from 'autocannon';

/**
 * Configuration for load testing
 */
const config = {
  url: process.env.TARGET_URL || 'http://localhost:3000/api', // Target endpoint
  connections: parseInt(process.env.CONNECTIONS || '10', 10), // Concurrent connections
  duration: parseInt(process.env.DURATION || '10', 10),       // Test duration in seconds
  pipelining: 1,                                              // HTTP pipelining factor
  headers: {
    'content-type': 'application/json',
  },
};

console.log('--------------------------------------------------');
console.log(`Starting Load Test on: ${config.url}`);
console.log(`Connections: ${config.connections} | Duration: ${config.duration}s`);
console.log('--------------------------------------------------');

const instance = autocannon(config, (err, result) => {
  if (err) {
    console.error('Error running load test:', err);
    return;
  }
  console.log('\n--- Load Test Complete ---');
  console.log(`Requests/sec (Avg): ${result.requests.average}`);
  console.log(`Latency (Avg): ${result.latency.average} ms`);
  console.log(`Throughput (Avg): ${(result.throughput.average / 1024 / 1024).toFixed(2)} MB/sec`);
  console.log(`Total Requests Sent: ${result.requests.sent}`);
  console.log(`2xx Responses: ${result['2xx']}`);
  console.log(`4xx Responses: ${result['4xx']}`);
  console.log(`5xx Responses: ${result['5xx']}`);
});

// Track real-time progress
autocannon.track(instance, { renderProgressBar: true });
