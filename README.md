# Enterprise Playwright Test Automation Framework

[![Playwright Tests](https://github.com/your-org/pwt-ent-frmwrk/actions/workflows/playwright.yml/badge.svg)](https://github.com/your-org/pwt-ent-frmwrk/actions/workflows/playwright.yml)

A production-ready, enterprise-level test automation framework built with **Playwright** and **TypeScript**. This framework is designed to be **scalable**, **maintainable**, **reusable**, and **secure**.

## 🚀 Features

- ✅ **TypeScript** for type safety and better IDE support
- ✅ **Page Object Model (POM)** with component-based architecture
- ✅ **Multi-environment support** (dev, staging, production)
- ✅ **Secure credential management** with encryption
- ✅ **API testing** using Playwright's built-in APIRequestContext
- ✅ **Database utilities** for PostgreSQL and MySQL
- ✅ **Comprehensive logging** with Winston
- ✅ **Multiple reporters** (HTML, JSON, JUnit)
- ✅ **Docker support** for containerized execution
- ✅ **CI/CD integration** with GitHub Actions
- ✅ **Parallel execution** and test sharding
- ✅ **Screenshot/video capture** on failures
- ✅ **Retry mechanisms** for flaky tests
- ✅ **Custom fixtures** for test setup
- ✅ **Test data factories** with Faker.js

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Project Structure](#project-structure)
- [Running Tests](#running-tests)
- [Writing Tests](#writing-tests)
- [Page Objects](#page-objects)
- [API Testing](#api-testing)
- [Database Testing](#database-testing)
- [Reporting](#reporting)
- [CI/CD](#cicd)
- [Docker](#docker)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## 🔧 Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** 9+ or **yarn** 1.22+
- **Git**
- **Docker** (optional, for containerized execution)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pwt-ent-frmwrk
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory (use `.env.example` as template):

```env
# Environment
NODE_ENV=development

# Application URLs
BASE_URL=http://localhost:3000
API_BASE_URL=http://localhost:3000/api

# Test Credentials
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=TestPassword123!

# Database (if needed)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=testdb
DB_USER=testuser
DB_PASSWORD=testpassword

# Encryption Key
ENCRYPTION_KEY=your-32-character-encryption-key
```

### Playwright Configuration

The framework is configured in `playwright.config.ts`:

- **Browsers**: Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari
- **Parallel execution**: Enabled by default
- **Retries**: 1 retry locally, 2 in CI
- **Screenshots**: On failure
- **Videos**: On failure
- **Reporters**: HTML, JSON, JUnit

## 📁 Project Structure

```
pwt-ent-frmwrk/
├── .github/
│   └── workflows/
│       └── playwright.yml          # CI/CD pipeline
├── src/
│   ├── config/
│   │   ├── environment.config.ts   # Environment configuration
│   │   └── secrets.config.ts       # Secrets management
│   ├── pages/
│   │   ├── base/
│   │   │   ├── BasePage.ts         # Base page class
│   │   │   └── BaseComponent.ts    # Base component class
│   │   └── LoginPage.ts            # Example page object
│   ├── components/
│   │   └── HeaderComponent.ts      # Example component
│   ├── utils/
│   │   ├── logger.util.ts          # Logging utility
│   │   ├── api.util.ts             # API testing utility
│   │   ├── database.util.ts        # Database utilities
│   │   ├── screenshot.util.ts      # Screenshot utilities
│   │   ├── retry.util.ts           # Retry mechanisms
│   │   └── encryption.util.ts      # Encryption utilities
│   ├── testdata/
│   │   ├── users.data.ts           # Test user data
│   │   └── testdata.factory.ts     # Data generation
│   ├── fixtures/
│   │   └── test.fixtures.ts        # Custom fixtures
│   └── hooks/
│       ├── global.setup.ts         # Global setup
│       └── global.teardown.ts      # Global teardown
├── tests/
│   ├── ui/
│   │   └── login.spec.ts           # UI tests
│   └── api/
│       └── users.api.spec.ts       # API tests
├── playwright.config.ts            # Playwright configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Dependencies and scripts
├── Dockerfile                      # Docker image
├── docker-compose.yml              # Docker Compose
└── README.md                       # This file
```

## 🧪 Running Tests

### Run all tests
```bash
npm test
```

### Run UI tests only
```bash
npm run test:ui
```

### Run API tests only
```bash
npm run test:api
```

### Run tests in headed mode
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests for specific browser
```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### Run mobile tests
```bash
npm run test:mobile
```

### View HTML report
```bash
npm run report
```

### Multi-Environment Testing

Run tests against different environments (Dev, QA, Staging):

#### Development Environment
```bash
npm run test:dev        # All tests in DEV
npm run test:dev:ui     # UI tests in DEV
npm run test:dev:api    # API tests in DEV
```

#### QA Environment
```bash
npm run test:qa         # All tests in QA
npm run test:qa:ui      # UI tests in QA
npm run test:qa:api     # API tests in QA
```

**Setup:**
1. Create environment-specific files:
   ```bash
   cp .env.dev.example .env.dev
   cp .env.qa.example .env.qa
   ```
2. Edit files with your environment URLs and credentials
3. Run tests with environment-specific commands

📖 **See [Environment Setup Guide](./docs/ENVIRONMENT_SETUP.md) for detailed instructions**


## ✍️ Writing Tests

### Basic Test Structure

```typescript
import { test, expect } from '../../src/fixtures/test.fixtures';
import { TestUsers } from '../../src/testdata/users.data';

test.describe('Feature Name', () => {
  test('should do something', async ({ page, loginPage }) => {
    // Arrange
    const user = TestUsers.testUser;
    
    // Act
    await loginPage.navigate();
    await loginPage.login(user.email, user.password);
    
    // Assert
    await expect(page).toHaveURL(/dashboard/);
  });
});
```

### Using Fixtures

The framework provides custom fixtures for automatic initialization:

```typescript
test('example test', async ({ loginPage, headerComponent, apiUtil }) => {
  // loginPage, headerComponent, and apiUtil are automatically initialized
  await loginPage.navigate();
  await headerComponent.verifyHeaderVisible();
  const response = await apiUtil.get('/users');
});
```

## 📄 Page Objects

### Creating a Page Object

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';

export class MyPage extends BasePage {
  protected pageUrl = '/my-page';
  
  private readonly myButton: Locator;
  
  constructor(page: Page) {
    super(page);
    this.myButton = page.locator('[data-testid="my-button"]');
  }
  
  async clickMyButton(): Promise<void> {
    await this.click(this.myButton, 'my button');
  }
}
```

## 🌐 API Testing

### Using API Utility

```typescript
test('API test example', async ({ apiUtil }) => {
  // GET request
  const response = await apiUtil.get('/users');
  expect(response.status()).toBe(200);
  
  // POST request
  const createResponse = await apiUtil.post('/users', {
    data: { name: 'John Doe', email: 'john@example.com' }
  });
  
  // Parse response
  const user = await apiUtil.parseJson(createResponse);
  expect(user).toHaveProperty('id');
});
```

## 🗄️ Database Testing

### Using Database Utility

```typescript
import { PostgresUtil } from '../utils/database.util';

const db = new PostgresUtil();

// Query
const users = await db.query('SELECT * FROM users WHERE active = $1', [true]);

// Insert
const newUser = await db.insert('users', {
  name: 'John Doe',
  email: 'john@example.com'
});

// Clean up
await db.close();
```

## 📊 Reporting

### HTML Report

Playwright generates a beautiful HTML report automatically:

```bash
npm run report
```

### CI/CD Reports

In CI/CD, reports are uploaded as artifacts:
- HTML reports
- JSON results
- JUnit XML (for integration with test management tools)

## 🔄 CI/CD

### GitHub Actions

The framework includes a comprehensive GitHub Actions workflow:

- Runs on push, PR, and schedule
- Parallel execution across browsers
- Test sharding for faster execution
- Artifact upload
- Slack notifications on failure

### Required Secrets

Configure these secrets in your GitHub repository:

- `BASE_URL`
- `API_BASE_URL`
- `TEST_USER_EMAIL`
- `TEST_USER_PASSWORD`
- `ENCRYPTION_KEY`
- `SLACK_WEBHOOK_URL` (optional)

## 🐳 Docker

### Build Docker image
```bash
npm run docker:build
```

### Run tests in Docker
```bash
npm run docker:run
```

### Using Docker Compose
```bash
docker-compose up
```

## 🎯 Best Practices

1. **Use Page Objects**: Encapsulate page logic in page objects
2. **Use Data-Testid**: Prefer `data-testid` attributes for stable selectors
3. **Avoid Hard Waits**: Use Playwright's auto-waiting features
4. **Keep Tests Independent**: Each test should be able to run independently
5. **Use Fixtures**: Leverage fixtures for common setup
6. **Log Appropriately**: Use the logger utility for debugging
7. **Handle Secrets Securely**: Never commit credentials
8. **Write Descriptive Tests**: Use clear test names and descriptions
9. **Use TypeScript**: Leverage type safety
10. **Review Reports**: Always check test reports after runs

## 🐛 Troubleshooting

### Tests are flaky
- Check network conditions
- Increase timeouts if needed
- Use proper wait strategies
- Enable retry mechanism

### Browsers not installing
```bash
npx playwright install --with-deps
```

### Environment variables not loading
- Ensure `.env` file exists
- Check file permissions
- Verify variable names

### TypeScript errors
```bash
npm run lint
```

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Framework Architecture](./docs/ARCHITECTURE.md)
- [Contributing Guidelines](./docs/CONTRIBUTING.md)

## 📝 License

ISC

## 👥 Contributors

- Your Team

---

**Happy Testing! 🎭**
