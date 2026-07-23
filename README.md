# Performance & Load Testing Suite

A Node.js load testing setup using [autocannon](https://github.com/mcollina/autocannon) for HTTP endpoint performance benchmarking.

## Setup

Install dependencies:
```bash
npm install
```

## Running Load Tests

To run the load test script with default parameters (10 concurrent connections for 10 seconds against `http://localhost:3000/api`):

```bash
npm run test:load
```

### Customizing Target & Parameters

You can pass environment variables to target different endpoints or change load parameters:

```bash
TARGET_URL="http://localhost:5000/api/health" CONNECTIONS=50 DURATION=20 npm run test:load
```

- **`TARGET_URL`**: The endpoint to benchmark.
- **`CONNECTIONS`**: Number of concurrent virtual connections.
- **`DURATION`**: Test duration in seconds.
# ddos_request_testing
