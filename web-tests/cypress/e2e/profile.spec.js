import LoginPage from "../support/pages/LoginPage";
import ProfilePage from "../support/pages/ProfilePage";

describe("Profile Update Test", () => {
  it("should log in and update profile details", () => {
    // Step 1: Visit login page
    cy.visit("https://multyfi.com/?mode=login");

    // Step 2: Enter phone & OTP (fake OTP handled)
    LoginPage.sendPhoneAndEnterOtp("91 66666 55555", "5151");

    // Step 3: Wait for dashboard URL
    cy.url({ timeout: 30000 }).should("include", "/dashboard");

    // Step 4: Open profile popup
    ProfilePage.openProfilePopup();

    // Step 5: Click edit icon
    ProfilePage.clickEditIcon();

    // Step 6: Update fields
    ProfilePage.updateName("Faiz Test");
    ProfilePage.updateEmail("faiztest@example.com");

    // Step 7: Submit changes
    ProfilePage.submitProfile();

    // Step 8: Verify success (optional)
    // ProfilePage.verifySuccess();
  });
});
