# 🧪 Exploratory Testing Report – MultyFi Web App

## 🎯 Objective
To explore the **MultyFi** web application for UI, usability, and functional issues that may not be covered by automated tests.

---

## 🔧 Environment
| Parameter | Details |
|------------|----------|
| Platform | Web (Google Chrome) |
| URL | [https://multyfi.com](https://multyfi.com) |
| Test User | Mobile: +91 66666 55555 |
| OTP | 5151 |
| Date of Testing | November 2025 |
| Tester | Mohd Faiz |

---

## 🧭 Scope of Testing
- Login and authentication flow  
- Navigation (dashboard, contact page, etc.)  
- Form validations (email, OTP, etc.)  
- Dashboard access without login  
- UI consistency and responsiveness  

---

## 🐞 Bugs & Observations

### 🐛 **Bug #1 – Invalid Email Format Not Properly Validated**
**Steps to Reproduce:**
1. Go to **Login Page**.  
2. Enter an invalid email like `faiz@` or `faiz123`.  
3. Click **Submit**.

**Expected Result:**  
System should show a validation error — “Please enter a valid email.”

**Actual Result:**  
No error message is shown; page accepts invalid email format.

**Severity:** 🟠 Medium  
**Screenshot:**  
![Bug 1](./screenshots/bug1.png)

---

### 🐛 **Bug #2 – Dashboard Accessible via Direct URL Without Login**
**Steps to Reproduce:**
1. Open a new browser tab.  
2. Go directly to [https://multyfi.com/dashboard](https://multyfi.com/dashboard).  

**Expected Result:**  
User should be redirected to the login page.

**Actual Result:**  
Dashboard is sometimes accessible without authentication.

**Severity:** 🔴 High  
**Screenshot:**  
![Bug 2](./screenshots/bug2.png)

---

### 🐛 **Bug #3 – Back Button Causes Session Logout**
**Steps to Reproduce:**
1. Login successfully into the MultyFi dashboard.  
2. Click the browser’s **Back** button.  
3. Try navigating again to the dashboard.

**Expected Result:**  
App should maintain the session.

**Actual Result:**  
User is unexpectedly logged out and redirected to the login page.

**Severity:** 🟠 Medium  
**Screenshot:**  
![Bug 3](./screenshots/bug3.png)

---

## 💡 Additional Observations
- Dashboard charts take longer to load on first visit.  
- Some stock logos return 404 errors (missing images).  
- Mobile responsiveness issues observed on smaller screen widths (<400px).  

---

## ✅ Recommendations
- Add robust **frontend validation** for login inputs.  
- Protect all routes with **authentication checks**.  
- Optimize images and reduce load time for better UX.  
- Improve **mobile view scaling** and padding in dashboard cards.

---

## 📦 Deliverables
| File | Description |
|-------|--------------|
| `BUG_REPORT.md` | This document |
| `screenshots/bug1.png` | Invalid email issue |
| `screenshots/bug2.png` | Unauthorized dashboard access |
| `screenshots/bug3.png` | Back button logout issue |

---

## 🧑‍💻 Tester Info
**Name:** Mohd Faiz  
**Role:** QA Tester  
**Date:** November 2025  
**Tool Used:** Manual Exploratory Testing on Chrome
