# Appium Setup Guide

## 📱 Introduction
Appium is an open-source tool for automating mobile applications.  
We use it to test the Multyfi mobile app for basic functional and UI flows.

---

## 🧰 Prerequisites
- Node.js (v16 or above)
- Appium Server
- Android Studio (with SDK tools)
- Emulator or Physical Android Device
- Appium Inspector (optional for element identification)

---

## ⚙️ Installation Steps
```bash
# Install Appium globally
npm install -g appium

# Verify installation
appium -v

# Install Android driver
appium driver install uiautomator2
🧩 Appium Project Structure
pgsql
Copy code
mobile-tests/
 ├── tests/
 │    └── login.test.js
 ├── config/
 │    └── capabilities.json
 └── package.json
🚀 Running Tests
bash
Copy code
npx appium
# In another terminal
npx wdio run wdio.conf.js
✅ Sample Test Flow
Launch app on emulator

Enter mobile number → tap on “Send OTP”

Verify OTP → access dashboard

Assert successful navigation

📝 Notes
Ensure emulator or real device is connected (adb devices)

Use Appium Inspector for element locators



