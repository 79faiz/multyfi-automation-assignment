import LoginPage from "../support/pages/LoginPage";

describe("Login flow", () => {
  it("should login using phone + OTP", () => {
    LoginPage.visit();

    // Enter phone and OTP
    LoginPage.sendPhoneAndEnterOtp("916666655555", "5151");

    // Verify successful login
    // Option 1: Check URL if redirected to /dashboard
    cy.url().should("include", "/dashboard/");

    // Option 2: Check for a visible element after login
    cy.get("#dashboard-header").should("be.visible"); // replace with actual element id/class
  });
});
