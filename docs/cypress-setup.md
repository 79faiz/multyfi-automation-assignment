# Cypress Setup Guide

## 🎯 Objective
Use **Cypress** for end-to-end (E2E) testing of Multyfi’s web application — testing UI, login flows, and navigation behavior.

---

## 🧩 Tool Used
**Cypress** — a JavaScript end-to-end testing framework for modern web apps.

---

## ⚙️ Installation Steps

### 1. Initialize Project
Open terminal in your project folder and run:
```bash
npm init -y
2. Install Cypress
bash
Copy code
npm install cypress --save-dev
3. Verify Installation
bash
Copy code
npx cypress verify
4. Open Cypress Test Runner
bash
Copy code
npx cypress open
📁 Folder Structure
After opening Cypress for the first time, this folder will appear:

arduino
Copy code
cypress/
 ├── e2e/
 │    └── multyfi_test.cy.js
 ├── fixtures/
 ├── support/
 └── cypress.config.js
🧪 Example Test: Multyfi Login & Dashboard
File: cypress/e2e/multyfi_test.cy.js

js
Copy code
describe('Multyfi App - Basic UI Flow', () => {

  it('Visits the Multyfi login page', () => {
    cy.visit('https://multyfi.com/?mode=login');
    cy.contains('Login').should('exist');
  });

  it('Enters valid mobile and OTP, then logs in', () => {
    cy.get('input[name="mobile"]').type('6666655555');
    cy.contains('Send OTP').click();
    cy.wait(3000);
    cy.get('input[name="otp"]').type('5151');
    cy.contains('Verify OTP').click();
  });

  it('Checks that dashboard loads successfully', () => {
    cy.url().should('include', '/dashboard');
    cy.contains('Dashboard').should('be.visible');
  });

  it('Navigates between pages', () => {
    cy.contains('About Us').click();
    cy.url().should('include', '/about-us');
    cy.go('back');
    cy.url().should('include', '/dashboard');
  });

});
▶️ Run Tests (Headless Mode)
To execute Cypress tests without opening the GUI:

bash
Copy code
npx cypress run
To run a specific test:

bash
Copy code
npx cypress run --spec "cypress/e2e/multyfi_test.cy.js"
📊 Expected Output
When the test runs successfully, you’ll see:

pgsql
Copy code
  Multyfi App - Basic UI Flow
    ✓ Visits the Multyfi login page
    ✓ Enters valid mobile and OTP, then logs in
    ✓ Checks that dashboard loads successfully
    ✓ Navigates between pages

  4 passing (12s)
🧠 Notes
Default Test User:

Mobile: +91 66666 55555

OTP: 5151

Add more test cases for negative flows, such as:

Invalid mobile numbers

Wrong OTPs

Unauthenticated dashboard access

📁 Deliverables
Cypress config folder (/cypress)

Test file: multyfi_test.cy.js

Screenshot or video evidence (Cypress auto-generates them on failure)





