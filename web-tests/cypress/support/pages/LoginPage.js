class LoginPage {
  visit() {
    cy.visit("https://multyfi.com/?mode=login");
  }

  sendPhoneAndEnterOtp(phone, otp) {
    // Wait for phone input to be enabled, then type
    cy.get("input.form-control")
      .first()
      .should("be.enabled")
      .clear()
      .type(phone);

    // Click Send OTP button (first MUI button)
    cy.get("button.MuiButton-contained").first().click();

    // Wait for OTP input to appear and type OTP
    cy.get("#otp", { timeout: 30000 })
      .should("be.visible")
      .type(otp);

    // Click Login button (second MUI button)
    cy.get("button.MuiButton-contained").eq(1).click();
  }
}

export default new LoginPage();
