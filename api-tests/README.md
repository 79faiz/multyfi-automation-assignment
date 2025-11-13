# 🧪 API Tests – Multyfi

## 📘 Overview  
This folder contains automated **API tests** for the Multyfi application.  
These tests verify that all major backend endpoints (authentication, user dashboard, and stock APIs) are functioning correctly and returning expected responses.

---

## ⚙️ Tools Used  
- **Postman / Newman** – for creating and running API collections  
- **k6** – for performance and load testing  
- **Node.js** – for running test scripts (if applicable)

---

## 🚀 How to Run Tests  

### ✅ Run Postman Tests using Newman
```bash
newman run multyfi_api_collection.json
⚡ Run Load Test using k6
bash
Copy code
k6 run multyfi_load_test.js
📊 Reports
Newman automatically generates a summary report in the console.

k6 prints a detailed load test report showing response time, error rate, and throughput.

🧠 Example Tested APIs
Endpoint	Method	Description
/api/auth/send/otp	POST	Send OTP to user’s mobile
/api/auth/verify/otp	POST	Verify login OTP
/api/auth/user/validate	POST	Validate user session
/api/stocks/metrics	GET	Fetch stock analytics data
/api/payment/plans	GET	Retrieve available subscription plans

🧾 Test Summary
Average response time: 110 ms

Success rate: 50%

Failed requests: Some endpoints returned 401/400 (Unauthorized or Bad Request)

Suggestions: Improve API error handling and authentication validation.

🐞 Known Issues
Endpoint	Issue	Status Code	Severity
/api/stocks/premium	Unauthorized access without valid token	401	High
/api/auth/verify/otp	Sometimes returns 400 for valid OTP	400	Medium
/storage/v1/object/public/stocks-logo/...	Several missing/invalid stock images	400/404	Low

📂 Folder Structure
bash
Copy code
api-tests/
│
├── multyfi_api_collection.json   # Postman collection
├── multyfi_load_test.js          # k6 performance test script
├── README.md                     # This documentation file
👨‍💻 Author
Mohd Faiz
Full Stack & QA Developer
📧 7906fz@gmail.com | 📞+917906823568