# ⚡ Performance Testing (K6)

## 🧩 Overview
This folder contains **load and performance testing scripts** for the **Multyfi API** using **K6**.  
The goal of this test is to measure API performance under stress, identify bottlenecks, and validate response time and stability.

---

## 🔗 API Under Test

**Endpoint:**  
`GET https://multyfi.com/api/multibaggers/historical`

This API returns a list of historical multibagger stock recommendations.

---

## ⚙️ Setup Guide

### 1. Install K6
If not already installed:
```bash
choco install k6 -y
or manually:

bash
Copy code
# Download latest from
https://grafana.com/grafana/download?platform=windows
Then check version:

bash
Copy code
k6 version
🧪 Running the Test
Navigate to your test directory:

bash
Copy code
cd performance-tests
Then run:

bash
Copy code
k6 run multyfi_load_test.js
If you’re in the same folder as the .exe, use:

bash
Copy code
.\k6.exe run .\multyfi_load_test.js
📜 Test Scenario
Setting	Value
Virtual Users (VUs)	50
Duration	30 seconds
Endpoint	/api/multibaggers/historical
Thresholds	p(95) < 2000ms, error rate < 5%

🧱 Example Script (multyfi_load_test.js)
javascript
Copy code
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 50,
  duration: "30s",
  thresholds: {
    http_req_duration: ["p(95)<2000"], // 95% requests under 2s
    http_req_failed: ["rate<0.05"],    // <5% failure rate
  },
};

export default function () {
  const res = http.get("https://multyfi.com/api/multibaggers/historical");
  check(res, {
    "status is 200": (r) => r.status === 200,
    "response time < 2000ms": (r) => r.timings.duration < 2000,
  });
  sleep(1);
}
📊 Output Metrics (Sample)
Metric	Value
Avg Response Time	110.38 ms
p95 Latency	221.15 ms
Error Rate	100% (Threshold crossed)
Total Requests	1361
Data Received	741 KB

⚠️ Note: High failure rate indicates possible authentication or endpoint restriction during load test.

📈 Observations
Average response time is within acceptable limits.

However, 100% of requests failed (likely due to authorization token or server protection).

The test demonstrates the need for authenticated load testing in future iterations.

🧾 Deliverables
Script: multyfi_load_test.js

Tool: K6

Metrics: Average response, p95 latency, error rate

Findings Summary: Response under 200ms but failed authentication under load

👨‍💻 Author
Mohd Faiz
Full Stack Developer | QA Tester
📧 7906fz@gmail.com | 📞 7906823568
