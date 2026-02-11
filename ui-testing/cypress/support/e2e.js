// Import commands
import './commands'
import 'cypress-mochawesome-reporter/register'

// Configure global settings
Cypress.on('uncaught:exception', (err, runnable) => {
  // Prevent Cypress from failing tests on uncaught exceptions
  // Return false only for known non-critical errors
  if (err.message.includes('ResizeObserver') || 
      err.message.includes('Script error')) {
    return false
  }
  return true
})

// Before each test
beforeEach(() => {
  // Clear cookies and local storage before each test
  cy.clearCookies()
  cy.clearLocalStorage()
})

// After each test
afterEach(function() {
  // Take screenshot on failure
  if (this.currentTest.state === 'failed') {
    const testName = this.currentTest.title
    cy.screenshot(`failed-${testName}`)
  }
})
