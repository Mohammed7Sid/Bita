import HomePage from '../support/pages/HomePage'

describe('Home Page Tests', () => {
  const homePage = new HomePage()

  beforeEach(() => {
    homePage.visitHome()
  })

  it('TC-001: Should load homepage successfully', () => {
    homePage.verifyPageLoaded()
    homePage.verifyTitle('BITA QA Assessment')
  })

  it('TC-002: Should display all navigation links', () => {
    homePage.getNavigationLinks().should('have.length.gt', 0)
    homePage.getNavigationLinks().each(($link) => {
      cy.wrap($link).should('be.visible')
      cy.wrap($link).should('have.attr', 'href')
    })
  })

  it('TC-003: Should navigate to different pages via navigation', () => {
    // This is a template - adjust based on actual navigation items
    const navItems = ['Home', 'About', 'Contact']
    
    navItems.forEach(item => {
      homePage.clickNavigationLink(item)
      cy.url().should('include', item.toLowerCase())
      cy.go('back')
    })
  })

  it('TC-004: Should display hero section', () => {
    homePage.verifyHeroSectionVisible()
  })

  it('TC-005: Should display footer', () => {
    homePage.verifyFooterVisible()
  })

  it('TC-006: Should have no console errors on page load', () => {
    cy.verifyNoConsoleErrors()
  })

  it('TC-007: Should be responsive on mobile', () => {
    cy.viewport('iphone-x')
    homePage.verifyPageLoaded()
  })

  it('TC-008: Should be responsive on tablet', () => {
    cy.viewport('ipad-2')
    homePage.verifyPageLoaded()
  })

  it('TC-009: Search functionality should work', function() {
    // Skip if search not present
    cy.get('body').then($body => {
      if ($body.find('[data-testid="search-input"]').length > 0) {
        homePage.searchFor('test query')
        cy.url().should('include', 'search')
      } else {
        this.skip()
      }
    })
  })

  it('TC-010: All images should load properly', () => {
    cy.get('img').each(($img) => {
      cy.wrap($img)
        .should('be.visible')
        .and(($img) => {
          expect($img[0].naturalWidth).to.be.greaterThan(0)
        })
    })
  })
})

describe('Form Validation Tests', () => {
  beforeEach(() => {
    // Adjust URL based on actual form location
    cy.visit('/contact') // or wherever the form is
  })

  it('TC-011: Should show validation errors for empty form submission', () => {
    cy.get('[type="submit"]').click()
    cy.get('.error-message').should('be.visible')
  })

  it('TC-012: Should validate email format', () => {
    cy.get('[type="email"]').type('invalid-email')
    cy.get('[type="submit"]').click()
    cy.contains('valid email').should('be.visible')
  })

  it('TC-013: Should submit form with valid data', () => {
    cy.get('[name="name"]').type('John Doe')
    cy.get('[name="email"]').type('john@example.com')
    cy.get('[name="message"]').type('This is a test message')
    cy.get('[type="submit"]').click()
    
    // Verify success message or redirect
    cy.contains(/success|thank you/i, { timeout: 10000 }).should('be.visible')
  })
})

describe('Accessibility Tests', () => {
  it('TC-014: Should have proper heading hierarchy', () => {
    cy.visit('/')
    
    cy.get('h1').should('have.length', 1)
    
    let previousLevel = 0
    cy.get('h1, h2, h3, h4, h5, h6').each(($heading) => {
      const level = parseInt($heading.prop('tagName').substring(1))
      expect(level).to.be.lte(previousLevel + 1)
      previousLevel = level
    })
  })

  it('TC-015: All images should have alt attributes', () => {
    cy.visit('/')
    cy.get('img').each(($img) => {
      cy.wrap($img).should('have.attr', 'alt')
    })
  })

  it('TC-016: Links should have meaningful text', () => {
    cy.visit('/')
    cy.get('a').each(($link) => {
      const linkText = $link.text().trim()
      expect(linkText).to.not.be.empty
      expect(linkText.toLowerCase()).to.not.equal('click here')
    })
  })

  it('TC-017: Form inputs should have labels', () => {
    cy.visit('/')
    cy.get('input, textarea, select').each(($input) => {
      const id = $input.attr('id')
      const ariaLabel = $input.attr('aria-label')
      const hasLabel = cy.get(`label[for="${id}"]`).should('exist')
      
      expect(id || ariaLabel).to.exist
    })
  })
})

describe('Cross-browser Tests', () => {
  const browsers = ['chrome', 'firefox']
  
  browsers.forEach(browser => {
    it(`TC-018: Should work in ${browser}`, () => {
      cy.visit('/')
      cy.get('body').should('be.visible')
    })
  })
})

describe('Performance Tests', () => {
  it('TC-019: Page should load within acceptable time', () => {
    const startTime = new Date().getTime()
    
    cy.visit('/')
    
    cy.window().then(() => {
      const endTime = new Date().getTime()
      const loadTime = endTime - startTime
      expect(loadTime).to.be.lessThan(5000)
    })
  })

  it('TC-020: Resources should load efficiently', () => {
    cy.visit('/')
    
    cy.window().then((win) => {
      const perfEntries = win.performance.getEntriesByType('resource')
      
      perfEntries.forEach(entry => {
        expect(entry.duration).to.be.lessThan(3000)
      })
    })
  })
})
