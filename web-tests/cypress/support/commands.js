const LoginPage = require('./pages/LoginPage')
const DashboardPage = require('./pages/DashboardPage')

Cypress.Commands.add('loginWithOtp', (phone, otp = '5151') => {
  LoginPage.visit()
  LoginPage.fillPhone(phone)
  LoginPage.submitLogin()
  cy.get('input[name="otp"]', { timeout: 20000 }).should('be.visible').type(otp)
  LoginPage.submitOtp()
  cy.url().should('include', '/dashboard')
})

// re-export pages for direct require usage
module.exports = {
  LoginPage,
  DashboardPage
}
