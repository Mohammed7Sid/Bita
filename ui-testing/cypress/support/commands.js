// Custom command for login (example)
Cypress.Commands.add('login', (email, password) => {
  cy.visit('/login')
  cy.get('[data-testid="email-input"]').type(email)
  cy.get('[data-testid="password-input"]').type(password)
  cy.get('[data-testid="login-button"]').click()
})

// Custom command for form filling
Cypress.Commands.add('fillForm', (formData) => {
  Object.keys(formData).forEach(key => {
    cy.get(`[data-testid="${key}"]`).type(formData[key])
  })
})

// Custom command to check accessibility
Cypress.Commands.add('checkA11y', () => {
  cy.injectAxe()
  cy.checkA11y(null, {
    runOnly: {
      type: 'tag',
      values: ['wcag2a', 'wcag2aa']
    }
  })
})

// Custom command to wait for page load
Cypress.Commands.add('waitForPageLoad', () => {
  cy.window().its('document.readyState').should('equal', 'complete')
})

// Custom command to check console errors
Cypress.Commands.add('checkConsoleErrors', () => {
  cy.window().then((win) => {
    expect(win.console.error).to.not.be.called
  })
})

// Custom command for API mocking
Cypress.Commands.add('mockAPI', (method, url, response) => {
  cy.intercept(method, url, response).as('apiCall')
})

// Custom command to verify element visibility with scroll
Cypress.Commands.add('shouldBeVisibleInViewport', { prevSubject: true }, (subject) => {
  cy.wrap(subject).scrollIntoView().should('be.visible')
})

// Custom command to take full page screenshot
Cypress.Commands.add('screenshotFullPage', (filename) => {
  cy.screenshot(filename, { capture: 'fullPage' })
})

// Custom command to verify no console errors
let consoleErrors = []
Cypress.on('window:before:load', (win) => {
  consoleErrors = []
  const originalError = win.console.error
  win.console.error = (...args) => {
    consoleErrors.push(args)
    originalError.apply(win.console, args)
  }
})

Cypress.Commands.add('verifyNoConsoleErrors', () => {
  cy.wrap(consoleErrors).should('have.length', 0)
})
