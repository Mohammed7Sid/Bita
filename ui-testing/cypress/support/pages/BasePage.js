class BasePage {
  constructor() {
    this.pageLoadTimeout = 30000
  }

  visit(url = '') {
    cy.visit(url)
    this.waitForPageLoad()
    return this
  }

  waitForPageLoad() {
    cy.window().its('document.readyState').should('equal', 'complete')
    return this
  }

  getElement(selector) {
    return cy.get(selector)
  }

  getElementByTestId(testId) {
    return cy.get(`[data-testid="${testId}"]`)
  }

  click(selector) {
    this.getElement(selector).click()
    return this
  }

  type(selector, text) {
    this.getElement(selector).clear().type(text)
    return this
  }

  verifyElementVisible(selector) {
    this.getElement(selector).should('be.visible')
    return this
  }

  verifyElementNotVisible(selector) {
    this.getElement(selector).should('not.be.visible')
    return this
  }

  verifyText(selector, text) {
    this.getElement(selector).should('contain.text', text)
    return this
  }

  verifyUrl(url) {
    cy.url().should('include', url)
    return this
  }

  scrollToElement(selector) {
    this.getElement(selector).scrollIntoView()
    return this
  }

  takeScreenshot(name) {
    cy.screenshot(name)
    return this
  }

  verifyTitle(title) {
    cy.title().should('include', title)
    return this
  }
}

export default BasePage
