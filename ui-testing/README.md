# Part 2: UI Testing - Cypress Automation

## Overview

This directory contains UI automation tests for the BITA QA Assessment React/Next.js application using Cypress with Page Object Model architecture.

## 🎯 Features

- ✅ Cypress E2E testing framework
- ✅ Page Object Model for maintainability
- ✅ Custom commands for reusability
- ✅ Mochawesome HTML reports
- ✅ Screenshot and video capture
- ✅ Cross-browser testing (Chrome, Firefox)
- ✅ Responsive design testing
- ✅ Accessibility testing
- ✅ GitLab CI/CD integration

## 📁 Project Structure

```
ui-testing/
├── cypress/
│   ├── e2e/                    # Test specifications
│   │   └── homepage.cy.js      # Homepage tests
│   ├── support/
│   │   ├── pages/              # Page Object Model
│   │   │   ├── BasePage.js     # Base page with common methods
│   │   │   └── HomePage.js     # Homepage page object
│   │   ├── commands.js         # Custom Cypress commands
│   │   └── e2e.js              # Support file configuration
│   ├── fixtures/               # Test data
│   └── screenshots/            # Test screenshots
├── cypress.config.js           # Cypress configuration
├── package.json                # Dependencies
├── test-cases.md              # Manual test cases documentation
├── .gitlab-ci.yml             # CI/CD pipeline
└── README.md                  # This file
```

## 🚀 Installation

### Prerequisites

- Node.js 18+ and npm
- Application running on `http://localhost:3000`

### Setup Steps

1. **Navigate to directory**:
   ```bash
   cd ui-testing
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Verify installation**:
   ```bash
   npx cypress verify
   ```

## 🧪 Running Tests

### Interactive Mode (Cypress UI)

```bash
npm run cy:open
```

This will:
- Open Cypress Test Runner
- Allow you to select and run individual tests
- Provide live reloading
- Show detailed step-by-step execution

### Headless Mode (CI/CD)

```bash
# Run all tests
npm test

# Run with specific browser
npm run cy:run:chrome
npm run cy:run:firefox

# Run with headed browser (visible)
npm run cy:run:headed
```

### Running Specific Tests

```bash
# Run specific spec file
npx cypress run --spec "cypress/e2e/homepage.cy.js"

# Run tests matching pattern
npx cypress run --spec "cypress/e2e/**/*homepage*.cy.js"
```

## 📊 Test Reports

### Mochawesome HTML Reports

After running tests, reports are generated in:
```
cypress/reports/html/index.html
```

To view:
```bash
open cypress/reports/html/index.html
```

Report includes:
- Test execution summary
- Pass/fail statistics
- Test duration
- Screenshots of failures
- Full test hierarchy

### Video Recordings

Videos of test runs are saved in:
```
cypress/videos/
```

### Screenshots

Screenshots on failures are saved in:
```
cypress/screenshots/
```

## 🏗️ Page Object Model

### Structure

```javascript
// BasePage.js - Common methods for all pages
class BasePage {
  visit(url) { }
  getElement(selector) { }
  click(selector) { }
  type(selector, text) { }
  verifyElementVisible(selector) { }
}

// HomePage.js - Homepage specific methods
class HomePage extends BasePage {
  visitHome() { }
  verifyPageLoaded() { }
  clickNavigationLink(linkText) { }
  searchFor(searchTerm) { }
}
```

### Usage in Tests

```javascript
import HomePage from '../support/pages/HomePage'

describe('Homepage Tests', () => {
  const homePage = new HomePage()

  it('should load homepage', () => {
    homePage.visitHome()
    homePage.verifyPageLoaded()
  })
})
```

## 🔧 Custom Commands

Custom commands are defined in `cypress/support/commands.js`:

### Available Commands

```javascript
// Login command
cy.login(email, password)

// Fill form with data object
cy.fillForm({ name: 'John', email: 'john@example.com' })

// Wait for page load
cy.waitForPageLoad()

// Check console errors
cy.verifyNoConsoleErrors()

// Accessibility check
cy.checkA11y()

// API mocking
cy.mockAPI('GET', '/api/users', { users: [] })

// Scroll element into viewport
cy.get('#element').shouldBeVisibleInViewport()

// Full page screenshot
cy.screenshotFullPage('homepage')
```

### Usage Example

```javascript
it('should login successfully', () => {
  cy.login('user@example.com', 'password123')
  cy.url().should('include', '/dashboard')
})
```

## 📝 Test Cases

### Test Coverage

| Category | Test Count | Description |
|----------|-----------|-------------|
| Functional | 6 | Core functionality tests |
| Form Validation | 3 | Form input and validation |
| Responsive | 3 | Mobile and tablet views |
| Accessibility | 4 | A11y compliance |
| Performance | 2 | Load time and resource checks |
| Cross-browser | 2 | Browser compatibility |

### Test Scenarios

See [test-cases.md](test-cases.md) for detailed test case documentation including:
- Test case IDs
- Steps to reproduce
- Expected results
- Priority levels
- Status tracking

## 🔄 CI/CD Integration

### GitLab CI/CD Pipeline

The `.gitlab-ci.yml` file configures automated testing:

**Stages**:
1. `install` - Install dependencies
2. `test` - Run Cypress tests
3. `report` - Generate HTML reports

**Features**:
- Runs on every push to `main` and on merge requests
- Uses official Cypress Docker images
- Saves screenshots, videos, and reports as artifacts
- Artifacts expire in 30 days

### Pipeline Configuration

```yaml
cypress_tests:
  stage: test
  image: cypress/browsers:node-20.11.0-chrome-121
  script:
    - npm start &
    - npx wait-on http://localhost:3000
    - npm run cy:run:chrome
  artifacts:
    paths:
      - cypress/screenshots
      - cypress/videos
      - cypress/reports
```

### Setting Up CI/CD

1. **Push code to GitLab**
2. **Ensure application starts correctly** in CI environment
3. **Monitor pipeline** in GitLab UI
4. **Download artifacts** for test reports

## 🎨 Test Data Management

### Using Fixtures

```javascript
// cypress/fixtures/users.json
{
  "validUser": {
    "email": "test@example.com",
    "password": "password123"
  }
}

// In test
cy.fixture('users').then((users) => {
  cy.login(users.validUser.email, users.validUser.password)
})
```

### Environment Variables

Configure in `cypress.config.js`:

```javascript
env: {
  apiUrl: 'http://localhost:3000/api',
  baseUrl: 'http://localhost:3000'
}
```

Access in tests:
```javascript
const apiUrl = Cypress.env('apiUrl')
```

## 📱 Responsive Testing

### Viewport Presets

```javascript
// Mobile
cy.viewport('iphone-x')
cy.viewport(375, 667)

// Tablet
cy.viewport('ipad-2')
cy.viewport(768, 1024)

// Desktop
cy.viewport(1920, 1080)
```

### Responsive Test Example

```javascript
describe('Responsive Design', () => {
  const devices = [
    { name: 'mobile', width: 375, height: 667 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'desktop', width: 1920, height: 1080 }
  ]

  devices.forEach(device => {
    it(`should work on ${device.name}`, () => {
      cy.viewport(device.width, device.height)
      cy.visit('/')
      cy.get('body').should('be.visible')
    })
  })
})
```

## ♿ Accessibility Testing

Basic accessibility checks are included:

```javascript
it('should meet accessibility standards', () => {
  cy.visit('/')
  cy.injectAxe()
  cy.checkA11y()
})
```

For more comprehensive testing, consider:
- Installing `cypress-axe`
- Adding WCAG 2.1 AA compliance checks
- Testing keyboard navigation
- Verifying color contrast

## 🐛 Debugging

### Interactive Debugging

```javascript
it('debug test', () => {
  cy.visit('/')
  cy.debug() // Pause execution
  cy.get('.element').debug() // Debug specific element
})
```

### Console Logs

```javascript
it('should log values', () => {
  cy.get('.element').then($el => {
    console.log($el.text())
  })
})
```

### Time-travel Debugging

Use Cypress Test Runner to:
- Click on any command
- See DOM snapshot at that point
- Inspect network requests
- View console logs

## 🔍 Best Practices

### ✅ Do's

- Use data-testid attributes for selectors
- Implement Page Object Model
- Use custom commands for repeated actions
- Keep tests independent
- Use beforeEach for test setup
- Take screenshots on failures
- Write descriptive test names

### ❌ Don'ts

- Don't use fragile selectors (CSS classes)
- Avoid hardcoded waits (use cy.wait with alias)
- Don't share state between tests
- Avoid testing external services directly
- Don't use browser automation for API testing

## 📈 Performance Optimization

### Parallel Execution

```bash
# Run tests in parallel (requires Cypress Dashboard)
npx cypress run --parallel --record --key YOUR_KEY
```

### Test Retry

Configured in `cypress.config.js`:

```javascript
retries: {
  runMode: 2,    // Retry 2 times in CI
  openMode: 0    // Don't retry in interactive mode
}
```

### Video Compression

```javascript
videoCompression: 32  // Lower quality, smaller files
```

## 🆘 Troubleshooting

### Common Issues

**Tests timing out**:
```javascript
// Increase timeout
cy.get('.slow-element', { timeout: 10000 })
```

**Element not visible**:
```javascript
// Scroll into view
cy.get('.element').scrollIntoView().should('be.visible')
```

**Flaky tests**:
```javascript
// Wait for network idle
cy.intercept('GET', '/api/**').as('apiCalls')
cy.wait('@apiCalls')
```

**Application not starting in CI**:
- Check application logs
- Verify port 3000 is available
- Ensure all dependencies are installed

## 📚 Resources

- [Cypress Documentation](https://docs.cypress.io)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Page Object Model Pattern](https://docs.cypress.io/api/commands/session)
- [Cypress Examples](https://github.com/cypress-io/cypress-example-recipes)

## 🤝 Contributing

When adding new tests:
1. Follow Page Object Model pattern
2. Use descriptive test names
3. Add appropriate assertions
4. Update test-cases.md documentation
5. Ensure tests pass locally before pushing
6. Add screenshots for visual tests

## 📞 Support

For issues or questions:
- Check [Cypress Debugging Guide](https://docs.cypress.io/guides/guides/debugging)
- Review test output and screenshots
- Check application console for errors
- Consult test-cases.md for test documentation

---

*Part of QA Technical Assessment - UI Testing Section*
