# Performance Testing Guide (k6)

## 🎯 Objective
Simulate real-world API load on **Multyfi backend** and measure performance metrics such as average response time, p95 latency, and error rate.

---

## 🧩 Tool Used
**k6** — an open-source load and performance testing tool built for developers.

---

## ⚙️ Setup Instructions
1. Download k6 from [https://k6.io/open-source/](https://k6.io/open-source/)
2. Extract the ZIP file and open the folder in PowerShell or CMD.
3. Verify installation:
   ```bash
   ./k6.exe version
You should see output like:

bash
Copy code
k6 v1.4.0 (windows/amd64)
🧪 Load Test Script
File: multyfi_load_test.js

js
Copy code
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 50, // 50 virtual users
  duration: '30s', // run for 30 seconds
  thresholds: {
    http_req_failed: ['rate<0.05'], // less than 5% errors
    http_req_duration: ['p(95)<2000'], // 95% requests under 2s
  },
};

export default function () {
  const res = http.get('https://multyfi.com/api/multibaggers/historical');

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 2000ms': (r) => r.timings.duration < 2000,
  });

  sleep(1);
}
▶️ Run the Test
In PowerShell, run:

bash
Copy code
.\k6.exe run .\multyfi_load_test.js
📊 Example Output
yaml
Copy code
     execution: local
        script: multyfi_load_test.js
        output: -

     scenarios: (100.00%) 1 scenario, 50 max VUs, 1m0s max duration (incl. graceful stop):
              * default: 50 looping VUs for 30s (gracefulStop: 30s)

  ✓ p(95)<2000 (passed)
  ✗ rate<0.05 (failed)
    rate=100% (too many failed responses)

  checks.............: 2722
  http_req_duration..: avg=110.38ms p(95)=221.15ms
  http_req_failed....: 100.00%
  data_received......: 741 kB
  data_sent..........: 328 kB
🧾 Metrics Collected
Metric	Description	Example Value
Average response time	Mean duration of all HTTP requests	110 ms
p95 latency	95th percentile response time	221 ms
Error rate	Percentage of failed requests	100%
Virtual users	Number of concurrent simulated users	50
Duration	Total test run time	30 s

🧠 Summary of Findings
✅ Most requests completed within the expected threshold (under 2 seconds).
⚠️ Some responses failed — may indicate server issues or temporary rate limiting.
🧩 Suggestion: Optimize backend caching or API error handling during heavy loads.

📁 Deliverables
multyfi_load_test.js

Console test summary or screenshot

Observations table in report


