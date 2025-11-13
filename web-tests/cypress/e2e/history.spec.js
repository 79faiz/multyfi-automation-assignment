import LoginPage from "../support/pages/LoginPage";
import DashboardPage from "../support/pages/DashboardPage";

describe("Transaction History Test", () => {
  it("Should view transaction history", () => {
    // Step 1: Login
    LoginPage.visit();
    LoginPage.sendPhoneAndEnterOtp("6666655555", "5151");

    // Step 2: Wait for dashboard to load
    cy.url({ timeout: 30000 }).should("include", "/dashboard");

    // ---------- DEBUG: list nav container texts ----------
cy.get('nav, header, aside, .MuiDrawer-root, .MuiToolbar-root, .MuiAppBar-root', { timeout: 10000 })
.then($els => {
  cy.log('nav containers found: ' + $els.length);
  $els.each((i, el) => {
    if (i < 6) {
      const txt = Cypress.$(el).text().trim().replace(/\s+/g,' ').slice(0,400);
      cy.log(`nav[${i}] text: ` + txt);
    }
  });
});
cy.screenshot('dashboard-nav-debug', { capture: 'viewport' });
// ---------- end debug ----------


    // Step 3: Open transaction history
    DashboardPage.openHistory();

    // Step 4: Verify history table or content
    DashboardPage.verifyHistoryVisible();
  });
});
