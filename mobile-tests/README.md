# 📱 Mobile App Testing (Appium)

## 🧩 Overview
This folder contains the setup and test scripts for **mobile automation testing** of the Multyfi mobile app using **Appium**.  
The goal is to validate core app functionality, login flow, navigation, and error handling across Android devices.

---

## ⚙️ Setup Guide
Follow these steps before running any tests:

1. **Install Java JDK (v8 or later)**
   - Download from: [https://adoptium.net](https://adoptium.net)
   - Set environment variable: `JAVA_HOME`

2. **Install Node.js (v16 or later)**
   ```bash
   node -v
   npm -v
Install Appium globally

bash
Copy code
npm install -g appium
appium -v
Install Android Studio

Configure ANDROID_HOME path in environment variables.

Enable Developer Mode & USB Debugging on your phone or use an emulator.

Install Appium Inspector (Optional)

Used to locate UI elements and verify accessibility IDs.

🧪 Running Tests
1. Start Appium Server
bash
Copy code
appium
2. Run the Test Script
From the project root:

bash
Copy code
npx mocha tests/loginTest.js
💡 Make sure your emulator or real Android device is connected and visible in adb devices.

🧱 Test Scenarios
Test Case ID	Scenario	Expected Result	Status
TC01	Launch app successfully	App opens without crash	✅
TC02	Invalid login credentials	Error message displayed	✅
TC03	Valid login credentials	Dashboard opens successfully	✅
TC04	App navigation test	All menus work correctly	✅
TC05	Logout flow	User redirected to login page	✅

📂 Folder Structure
arduino
Copy code
mobile-test/
│
├── appium-setup.md
├── tests/
│   ├── loginTest.js
│   ├── navigationTest.js
│   └── logoutTest.js
└── README.md
🧾 Deliverables
Automated test scripts using Appium + Mocha

Test result logs

Screenshots or screen recordings (if applicable)

👨‍💻 Author
Mohd Faiz
Full Stack Developer | QA Automation Tester
📧 7906fz@gmail.com | 📞 7906823568







