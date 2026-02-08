# ParaSoftAutomation

## Overview

ParaSoftAutomation is a comprehensive test automation framework built with **Playwright** for testing the ParaBank web application. This project demonstrates end-to-end testing of user workflows including registration, account management, fund transfers, and bill payments.

## Project Details

- **Framework**: Playwright (Test automation framework)
- **Language**: JavaScript/Node.js
- **Version**: 1.0.0
- **Repository**: [GitHub - ParaSoftAutomation](https://github.com/sandeepMittal3011/ParaSoftAutomation)
- **Test Reporting**: Allure Reports & HTML Reports

## Key Features

- **UI Test Automation**: Complete user journey testing
- **API Integration**: RESTful API testing for transactions
- **Page Object Model (POM)**: Organized test structure with separate page classes
- **Fixtures**: Custom test fixtures for data management
- **Logging**: Comprehensive logging mechanism for test execution tracking
- **Allure Reporting**: Detailed test reports with trends and history
- **Cross-browser Testing**: Chrome browser configuration (extensible)

## Project Structure

```
ParaSoftAutomation/
├── tests/
│   ├── api/                      # API test files
│   │   └── FindTransactions.js
│   ├── fixtures/                 # Custom test fixtures
│   │   └── dataStoreFixture.js
│   ├── pages/                    # Page Object Model classes
│   │   ├── HomePage.js
│   │   ├── RegistrationPage.js
│   │   ├── LandingPage.js
│   │   ├── AboutUsPage.js
│   │   ├── ContactPage.js
│   │   ├── AccountsOverviewPage.js
│   │   ├── OpenNewAccountPage.js
│   │   ├── TransferFundsPage.js
│   │   ├── BillPayPage.js
│   │   └── ParaSoftPOManager.js  # Manager for all pages
│   ├── pagesInfo/                # Page information & selectors
│   │   └── (Various page info files)
│   ├── specFiles/                # Test specifications
│   │   └── paraSoft.spec.js
│   ├── utils/                    # Utility functions
│   │   ├── Constants.js
│   │   ├── CommonFunctions.js
│   │   ├── autoMethodLogger.js
│   │   ├── logger.js
│   │   └── globalSetup.js
│   ├── logs/                     # Test execution logs
│   └── playwright/               # Playwright configurations
├── allure-report/                # Generated Allure reports
├── allure-results/               # Raw Allure report data
├── playwright-report/            # HTML test reports
├── playwright.config.js          # Playwright configuration
├── package.json                  # Project dependencies
├── jenkinsFile                   # CI/CD pipeline configuration
└── README.md                     # This file
```

## Dependencies

### Dev Dependencies

- `@playwright/test` (v1.58.1): Testing framework
- `@types/node` (v25.2.0): TypeScript type definitions
- `allure-playwright` (v3.4.5): Allure report integration

### Production Dependencies

- `dotenv` (v17.2.3): Environment variable management

## Installation

1. Clone the repository:
```bash
git clone https://github.com/sandeepMittal3011/ParaSoftAutomation.git
cd ParaSoftAutomation
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file for environment variables:
```
baseURL=https://parabank.parasoft.com
ENV=prod
```

## Running Tests

### Run tests in production environment (Chrome):
```bash
npm run test:prodApp:chrome
```

### Run tests with Allure report generation
```bash
npm run test:prodApp:chrome:allure
```

This command will:

- Execute all tests in the chromium browser
- Generate Allure test results
- Automatically open the Allure report in your default browser

### Run specific test file
```bash
npx playwright test tests/specFiles/paraSoft.spec.js
```

## Test Coverage

### Main Test Suite: `paraSoft.spec.js`

The test suite covers the following user workflows:

1. **User Registration**: Create new user account with validation
2. **Account Management**: Open new account and view account overview
3. **Fund Transfer**: Transfer funds between accounts
4. **Bill Payment**: Process bill payments
5. **API Integration**: Verify transaction finding via API

## Configuration

### Playwright Config (`playwright.config.js`)

- **Timeout**: 60 seconds per test
- **Headless Mode**: Disabled (tests run in visible browser)
- **Retry Policy**: 2 retries on CI only
- **Screenshots**: Captured on failure only
- **Video Recording**: Retained on failure
- **Trace**: Retained on failure for debugging
- **Test Directory**: `./tests/specFiles`
- **Global Setup**: `./tests/utils/globalSetup.js`

## Reporting

### Allure Reports

- Location: `./allure-report/`
- Contains test metrics, trends, and detailed reports
- Access via: `allure open` or `npm run test:prodApp:allure`

### HTML Reports

- Location: `./playwright-report/`
- View via: `npx playwright show-report`

### Test Results

- Raw data: `./allure-results/` and `./test-results/`
- Includes screenshots, videos, and attachments for failed tests

## Key Components

### Page Object Manager

**ParaSoftPOManager.js**: Centralized manager for all page objects, providing easy access to all page classes.

### Custom Fixtures

**dataStoreFixture.js**: Custom Playwright fixture for managing shared test data across test steps.

### Utilities

- **Logger.js**: Logging framework for test execution tracking
- **CommonFunctions.js**: Reusable helper functions
- **Constants.js**: Centralized constant definitions
- **autoMethodLogger.js**: Automatic method execution logging

## CI/CD Integration

The project includes a `jenkinsFile` for CI/CD pipeline integration, enabling automated test execution in Jenkins.

## Environment Variables

The following environment variables can be configured:

| Variable | Purpose | Default |
|----------|---------|---------|
| `ENV` | Environment (dev/prod) | `prod` |
| `baseURL` | Application base URL | From .env file |

## Best Practices

- **Page Object Model**: All UI interactions are encapsulated in page classes
- **Test Data Management**: Centralized data store for managing test data
- **Logging**: Comprehensive logging for debugging and monitoring
- **Failure Artifacts**: Screenshots, videos, and traces are automatically captured
- **Serial Execution**: Tests are executed serially to maintain order and data consistency

## Troubleshooting

### Tests not running

- Ensure Node.js and npm are installed
- Run `npm install` to install all dependencies
- Check the `.env` file has correct `baseURL`

### Report generation issues

- Clear `allure-results` folder: `rm -rf allure-results`
- Reinstall allure: `npm install allure-playwright`
- Run tests again with: `npm run test:prodApp:allure`

### Browser issues

- Update Playwright browsers: `npx playwright install`
- Check system memory and browser compatibility

## Author

Created by Sandeep Mittal

## License

ISC

## Support

For issues or questions, please visit the [GitHub Issues page](https://github.com/sandeepMittal3011/ParaSoftAutomation/issues)
