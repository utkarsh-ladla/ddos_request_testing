# Enterprise Performance & Load Testing Suite

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)](https://nodejs.org/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Code Style: Prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg)](https://github.com/prettier/prettier)

An enterprise-grade, high-throughput HTTP benchmarking engine designed for API performance verification, stress testing, latency profiling, and service SLA validation. Built on Node.js and powered by [Autocannon](https://github.com/mcollina/autocannon).

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Architecture & Workflow](#-architecture--workflow)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Execution & Usage](#-execution--usage)
  - [Standard Benchmark Run](#standard-benchmark-run)
  - [Custom Parameterized Execution](#custom-parameterized-execution)
- [Configuration Reference](#-configuration-reference)
- [SLA Metrics & Performance Analysis](#-sla-metrics--performance-analysis)
- [CI/CD Automated Regression Testing](#-cicd-automated-regression-testing)
- [Production Safety Precautions](#-production-safety-precautions)
- [Contributing](#-contributing)
- [License & Support](#-license--support)

---

## 🧭 Overview

The **Enterprise Performance & Load Testing Suite** enables engineering teams to simulate heavy traffic scenarios, measure system degradation thresholds, and enforce Service Level Agreements (SLAs) across microservices and RESTful APIs.

By standardizing load testing procedures, developers and SREs can detect performance regressions, event-loop starvation, and database connection pool exhaustion before code hits production environments.

---

## ✨ Key Features

- 🚀 **High-Volume Traffic Generation**: Generates 20,000+ concurrent requests/sec with minimal CPU overhead.
- 🎯 **SLA & Latency Percentile Profiling**: Reports detailed P50, P97.5, P99, and maximum latency metrics.
- ⚙️ **Zero-Code Environment Customization**: Dynamically targets endpoints, concurrency, and duration via environment variables without modifying source code.
- 📊 **Real-time Console Tracking**: Live progress tracking and standardized ASCII output tables for rapid debugging.
- 🔄 **Continuous Integration Ready**: Easily integrates into GitHub Actions, GitLab CI, or Jenkins pipelines for automated regression gating.

---

## 🏗 Architecture & Workflow

```mermaid
graph TD
    A[Load Test Suite Runner] -->|Initializes Config| B[Autocannon Engine]
    B -->|Dispatches Concurrent HTTP Sockets| C[Target API Endpoint]
    C -->|Queries DB / Microservices| D[Backend Application Engine]
    D -->|HTTP 2xx / 4xx / 5xx Responses| B
    B -->|Calculates Latency & RPS Metrics| E[Performance Report & SLA Check]
```

---

## 🛠 Getting Started

### Prerequisites

Ensure your environment meets the following baseline requirements:

- **Node.js**: `v16.0.0` or higher
- **npm**: `v7.0.0` or higher
- **Target Service**: Accessible HTTP/HTTPS endpoint

### Installation

Clone the repository and install core dependencies:

```bash
# 1. Clone repository
git clone https://github.com/utkarsh-ladla/ddos_request_testing.git
cd ddos_request_testing

# 2. Install production & dev dependencies
npm install
```

---

## 🚀 Execution & Usage

### Standard Benchmark Run

To execute a baseline performance test against the default target (`http://localhost:3000/api` with 10 concurrent connections over 10 seconds):

```bash
npm run test:load
```

---

### Custom Parameterized Execution

You can dynamically configure target endpoints and load intensity by specifying inline environment variables:

#### 1. Standard API Route Benchmark

```bash
TARGET_URL="http://localhost:3010/api/products" CONNECTIONS=100 DURATION=15 npm run test:load
```

#### 2. High-Concurrency Stress Test

```bash
TARGET_URL="http://localhost:3010/api/orders" CONNECTIONS=500 DURATION=30 npm run test:load
```

---

## ⚙️ Configuration Reference

All runner parameters can be overridden using environment variables:

| Variable      | Type     | Default Value               | Description                                           |
| :------------ | :------- | :-------------------------- | :---------------------------------------------------- |
| `TARGET_URL`  | `string` | `http://localhost:3000/api` | Target HTTP/HTTPS endpoint URI under test             |
| `CONNECTIONS` | `number` | `10`                        | Number of simultaneous concurrent virtual connections |
| `DURATION`    | `number` | `10`                        | Total duration of the test execution (in seconds)     |

---

## 📊 SLA Metrics & Performance Analysis

### Sample Console Output

```text
--------------------------------------------------
Starting Load Test on: http://localhost:3010/api/products
Connections: 100 | Duration: 10s
--------------------------------------------------

┌─────────┬────────┬────────┬────────┬────────┬───────────┬──────────┬────────┐
│ Stat    │ 2.5%   │ 50%    │ 97.5%  │ 99%    │ Avg       │ Stdev    │ Max    │
├─────────┼────────┼────────┼────────┼────────┼───────────┼──────────┼────────┤
│ Latency │ 314 ms │ 394 ms │ 571 ms │ 625 ms │ 404.55 ms │ 62.88 ms │ 874 ms │
└─────────┴────────┴────────┴────────┴────────┴───────────┴──────────┴────────┘

--- Load Test Complete ---
Requests/sec (Avg): 240.5
Latency (Avg): 404.55 ms
Throughput (Avg): 10.08 MB/sec
Total Requests Sent: 2505
2xx Responses: 2405
4xx Responses: 0
5xx Responses: 0
```

### Metrics Glossary & SLA Evaluation Guidelines

- **Requests/sec (RPS)**: Measure of system throughput. Indicates how many transactions per second (TPS) your service processes under load.
- **Latency Percentiles (P50 / P95 / P99)**:
  - **P50 (Median)**: The baseline latency experienced by 50% of requests.
  - **P97.5 / P99**: Tail latency. Critical metric for evaluating high-concurrency degradation.
- **HTTP Status Breakdown**:
  - `2xx`: Successful requests meeting SLA.
  - `4xx`: Client errors (e.g., rate limits, invalid authorization tokens).
  - `5xx`: Application failure (e.g., event loop blocking, memory limit exceedance, database connection queue timeouts).

---

## 🔄 CI/CD Automated Regression Testing

Integrate load testing directly into GitHub Actions workflows to block performance regressions on pull requests:

```yaml
name: Performance Regression Check

on:
  pull_request:
    branches: [main, develop]

jobs:
  load-test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "18"

      - name: Install Dependencies
        run: npm ci

      - name: Run Load Test Verification
        run: |
          TARGET_URL="http://localhost:3010/api/products" CONNECTIONS=50 DURATION=10 npm run test:load
```

---

## ⚠️ Production Safety Precautions

> [!WARNING]
> **Do not run unthrottled load tests against live production environments without prior authorization and rate-limiting bypass policies.** High-concurrency testing can trigger Cloudflare/WAF IP blocks, exhaust production database pools, or cause unexpected downtime for real users.

---

## 🤝 Contributing

We welcome contributions! Please adhere to standard enterprise contribution guidelines:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/performance-enhancement`).
3. Commit your changes with descriptive messages (`git commit -m 'feat: add custom header authorization support'`).
4. Push to your branch and submit a Pull Request.

---

## 📄 License & Support

Distributed under the **ISC License**. See `LICENSE` for details.

For enterprise inquiries, security vulnerabilities, or infrastructure support, please submit an issue via the repository issue tracker.
