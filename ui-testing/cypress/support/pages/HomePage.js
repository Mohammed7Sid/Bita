import BasePage from './BasePage'

class HomePage extends BasePage {
  constructor() {
    super()
    
    // Selectors
    this.selectors = {
      logo: '[data-testid="app-logo"]',
      navigation: 'nav',
      navigationLinks: 'nav a',
      mainContent: 'main',
      footer: 'footer',
      searchInput: '[data-testid="search-input"]',
      searchButton: '[data-testid="search-button"]',
      heroSection: '[data-testid="hero-section"]',
      featuresSection: '[data-testid="features-section"]'
    }
  }

  visitHome() {
    return this.visit('/')
  }

  verifyPageLoaded() {
    this.verifyElementVisible(this.selectors.logo)
    this.verifyElementVisible(this.selectors.navigation)
    this.verifyElementVisible(this.selectors.mainContent)
    return this
  }

  clickNavigationLink(linkText) {
    cy.contains(this.selectors.navigationLinks, linkText).click()
    return this
  }

  searchFor(searchTerm) {
    this.type(this.selectors.searchInput, searchTerm)
    this.click(this.selectors.searchButton)
    return this
  }

  verifyHeroSectionVisible() {
    this.verifyElementVisible(this.selectors.heroSection)
    return this
  }

  getNavigationLinks() {
    return cy.get(this.selectors.navigationLinks)
  }

  verifyFooterVisible() {
    this.verifyElementVisible(this.selectors.footer)
    return this
  }
}

export default HomePage
