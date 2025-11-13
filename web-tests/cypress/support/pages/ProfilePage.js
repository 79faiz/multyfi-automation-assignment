class ProfilePage {
  visit() {
    cy.visit("https://multyfi.com/dashboard/");
  }

  openProfilePopup() {
    // Step 1: Wait for the avatar div and click (this opens the profile popup)
    cy.get('div.MuiAvatar-root.MuiAvatar-circular.MuiAvatar-colorDefault.css-164c08o', { timeout: 20000 })
      .should("be.visible")
      .click({ force: true });

    // Step 2: Wait for the dropdown/modal to appear
    cy.get('div[role="menu"], .MuiPopover-paper, .MuiModal-root', { timeout: 10000 })
      .should("be.visible");
  }

  clickEditIcon() {
    // Wait for profile popup to appear
    cy.get('.MuiPopover-paper, .MuiModal-root', { timeout: 10000 })
      .should("be.visible");
  
    // Find and click only the first edit (pencil) icon inside the popup
    cy.get('.MuiPopover-paper, .MuiModal-root', { timeout: 10000 })
      .find('svg[data-testid="EditIcon"]')
      .should("be.visible")
      .first()
      .click();
  
    // Ensure editable fields appear after clicking
    cy.get("#r8", { timeout: 15000 }).should("be.visible");
  }
  

  updateName(newName) {
    cy.get("#r8")
      .clear()
      .type(newName);
  }

  updateEmail(newEmail) {
    cy.get("#r9")
      .clear()
      .type(newEmail);
  }

  submitProfile() {
    cy.get("button.MuiButton-contained.css-3n1htq", { timeout: 10000 })
      .should("be.visible")
      .click();
  }

  verifySuccess() {
    cy.contains("Profile updated successfully", { timeout: 10000 })
      .should("be.visible");
  }
}

export default new ProfilePage();
