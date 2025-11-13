# Postman API Testing Guide

## 🎯 Objective
Use **Postman** and **Newman** to validate the Multyfi API endpoint performance, structure, and reliability.

---

## 🧩 Tools Used
- **Postman** – for manual API testing and collection creation  
- **Newman** – for command-line automation and report generation  

---

## ⚙️ Installation Steps

### 1. Install Postman
Download from the official website:  
👉 [https://www.postman.com/downloads](https://www.postman.com/downloads)

### 2. Install Newman (CLI)
Run this in your terminal or VS Code:
```bash
npm install -g newman
npm install -g newman-reporter-html
📁 Folder Structure
pgsql
Copy code
api-tests/
 ├── multyfi.postman_collection.json
 ├── env.json
 ├── newman/
 │    └── report.html
 └── README.md
🌐 API Endpoint
ruby
Copy code
GET https://multyfi.com/api/multibaggers/historical
🧾 Headers Used
Key	Value	Description
authtoken	7eoLEquiSoJGKQHcpkC4IoXepFioDvug	Authentication Token
mobile	917906823568	Required Mobile Header
Accept	application/json	Expected Response Format

🧪 Test Cases
✅ Positive Test
Goal: Verify that the API returns valid data with status 200 OK.

Expected Output:

Response Code: 200

status: "success"

data: Non-empty array of stock recommendations.

❌ Negative Test
Goal: Send wrong or missing headers.

Expected Output:

Response Code: 400 or 401

status: "error"

message: Proper error message displayed (e.g. “User doesn’t exist”).

🧠 Example Test Script
File: multyfi.postman_collection.json

js
Copy code
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has non-empty recommendations list", function() {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('data');
    pm.expect(jsonData.data).to.be.an('array').that.is.not.empty;
});
▶️ Running the Tests via Newman
1. Run with Basic CLI Report
bash
Copy code
newman run multyfi.postman_collection.json
2. Run with Environment File
bash
Copy code
newman run multyfi.postman_collection.json -e env.json
3. Run and Generate HTML Report
bash
Copy code
newman run multyfi.postman_collection.json -e env.json -r html
After running, the HTML report will be available in:

bash
Copy code
newman/report.html
📊 Sample Output Summary
sql
Copy code
┌───────────────────────────────┬───────────────────────┐
│             Test              │        Result         │
├───────────────────────────────┼───────────────────────┤
│ Status code is 200            │          PASS         │
│ Response has non-empty data   │          PASS         │
│ Invalid header returns error  │          PASS         │
└───────────────────────────────┴───────────────────────┘
✔ Collection run completed successfully.
🧠 Notes
Always ensure the authtoken and mobile headers are valid.

Update the token regularly, as it may expire.

Use env.json to store tokens or environment variables safely.

📁 Deliverables
Postman collection: multyfi.postman_collection.json

Environment file: env.json

Newman HTML Report: newman/report.html

Readme file: api-tests/README.md






