# Multi-Environment Configuration Guide

## Overview

This framework supports running tests against multiple environments (Development, QA, Staging, Production) with separate URLs and credentials for each environment.

## Setup Instructions

### 1. Create Environment-Specific Configuration Files

Create separate `.env` files for each environment:

#### Development Environment
```bash
cp .env.dev.example .env.dev
```

Edit `.env.dev` with your development environment details:
```env
BASE_URL=https://dev.yourapp.com
TEST_USER_EMAIL=testuser@dev.example.com
TEST_USER_PASSWORD=DevPassword123!
```

#### QA Environment
```bash
cp .env.qa.example .env.qa
```

Edit `.env.qa` with your QA environment details:
```env
BASE_URL=https://qa.yourapp.com
TEST_USER_EMAIL=testuser@qa.example.com
TEST_USER_PASSWORD=QaPassword123!
```

### 2. Running Tests Against Different Environments

#### Run All Tests in Development
```bash
npm run test:dev
```

#### Run UI Tests in Development
```bash
npm run test:dev:ui
```

#### Run API Tests in Development
```bash
npm run test:dev:api
```

#### Run All Tests in QA
```bash
npm run test:qa
```

#### Run UI Tests in QA
```bash
npm run test:qa:ui
```

#### Run API Tests in QA
```bash
npm run test:qa:api
```

### 3. Available NPM Scripts

| Script | Description |
|--------|-------------|
| `npm run test:dev` | Run all tests in DEV environment |
| `npm run test:dev:ui` | Run UI tests in DEV environment |
| `npm run test:dev:api` | Run API tests in DEV environment |
| `npm run test:qa` | Run all tests in QA environment |
| `npm run test:qa:ui` | Run UI tests in QA environment |
| `npm run test:qa:api` | Run API tests in QA environment |

### 4. Environment Variables Reference

Each environment file should contain:

```env
# Environment Type
NODE_ENV=development|staging|production

# Application URLs
BASE_URL=<your-app-url>
API_BASE_URL=<your-api-url>

# Test Credentials
TEST_USER_EMAIL=<test-user-email>
TEST_USER_PASSWORD=<test-user-password>
ADMIN_USER_EMAIL=<admin-email>
ADMIN_USER_PASSWORD=<admin-password>

# Database (Optional)
DB_HOST=<database-host>
DB_PORT=<database-port>
DB_NAME=<database-name>
DB_USER=<database-user>
DB_PASSWORD=<database-password>

# Security
ENCRYPTION_KEY=<32-character-key>
API_KEY=<api-key>

# Feature Flags
ENABLE_API_TESTS=true|false
ENABLE_DATABASE_TESTS=true|false

# Timeouts
DEFAULT_TIMEOUT=30000
API_TIMEOUT=10000

# Retry
MAX_RETRIES=3
RETRY_DELAY=1000

# Logging
LOG_LEVEL=debug|info|warn|error
LOG_TO_FILE=true|false
```

## How It Works

### 1. Environment Loading

The framework uses `dotenv-cli` to load environment-specific variables:

```bash
dotenv -e .env.dev -- playwright test
```

This loads variables from `.env.dev` before running tests.

### 2. Configuration Access

The framework automatically reads environment variables through:

**[environment.config.ts](file:///Users/vijaysurineni/playwright/pwt-ent-frmwrk/src/config/environment.config.ts)**
```typescript
export const config: EnvironmentConfig = {
  env: getCurrentEnvironment(),
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3000/api',
  // ... other config
};
```

**[secrets.config.ts](file:///Users/vijaysurineni/playwright/pwt-ent-frmwrk/src/config/secrets.config.ts)**
```typescript
export const getSecrets = (): Secrets => {
  return {
    testUser: {
      email: process.env.TEST_USER_EMAIL || '',
      password: process.env.TEST_USER_PASSWORD || '',
    },
    // ... other secrets
  };
};
```

### 3. Usage in Tests

Tests automatically use the loaded environment configuration:

```typescript
import { test } from '../../src/fixtures/test.fixtures';
import { TestUsers } from '../../src/testdata/users.data';

test('login test', async ({ loginPage }) => {
  // TestUsers.testUser automatically uses credentials from .env file
  const user = TestUsers.testUser;
  
  await loginPage.navigate(); // Uses BASE_URL from .env
  await loginPage.login(user.email, user.password);
});
```

## Advanced Usage

### 1. Programmatic Environment Selection

You can also set environment variables programmatically:

```bash
NODE_ENV=staging BASE_URL=https://qa.yourapp.com npm test
```

### 2. CI/CD Integration

In your CI/CD pipeline, use environment-specific files:

**GitHub Actions Example:**
```yaml
- name: Run tests in QA
  run: npm run test:qa
  env:
    TEST_USER_EMAIL: ${{ secrets.QA_TEST_USER_EMAIL }}
    TEST_USER_PASSWORD: ${{ secrets.QA_TEST_USER_PASSWORD }}
```

### 3. Docker with Environment Files

```bash
docker run --env-file .env.qa pwt-ent-frmwrk
```

### 4. Multiple Environments in Same Run

Run tests against multiple environments sequentially:

```bash
npm run test:dev && npm run test:qa
```

## Security Best Practices

1. **Never commit `.env` files** - Only commit `.env.*.example` files
2. **Use different credentials** for each environment
3. **Rotate credentials** regularly
4. **Use strong passwords** for test accounts
5. **Encrypt sensitive data** using the encryption utility
6. **Use CI/CD secrets** for production credentials

## Troubleshooting

### Environment Variables Not Loading

**Problem:** Tests are using default values instead of environment-specific values.

**Solution:**
1. Verify `.env.dev` or `.env.qa` file exists
2. Check file has correct variable names
3. Ensure `dotenv-cli` is installed: `npm install -D dotenv-cli`
4. Check npm script is using correct env file

### Wrong Environment Being Used

**Problem:** Tests are running against wrong environment.

**Solution:**
1. Check which npm script you're using
2. Verify `NODE_ENV` in your `.env` file
3. Check logs for environment confirmation:
   ```
   Environment: development
   Base URL: https://dev.yourapp.com
   ```

### Credentials Not Working

**Problem:** Login fails with correct credentials.

**Solution:**
1. Verify credentials in `.env` file match the environment
2. Check for extra spaces or quotes in `.env` file
3. Ensure user exists in target environment
4. Check password hasn't expired

## Example Workflow

### Setting Up New Environment

1. **Create environment file:**
   ```bash
   cp .env.dev.example .env.dev
   ```

2. **Edit with your details:**
   ```bash
   nano .env.dev
   # or
   code .env.dev
   ```

3. **Test the configuration:**
   ```bash
   npm run test:dev:ui -- --headed
   ```

4. **Verify logs show correct environment:**
   ```
   Environment: development
   Base URL: https://dev.yourapp.com
   ```

### Daily Testing Workflow

```bash
# Morning: Run smoke tests in DEV
npm run test:dev:ui

# After deployment: Run full suite in QA
npm run test:qa

# Before release: Run critical tests in QA
npm run test:qa -- --grep "@critical"
```

## Additional Resources

- [Environment Configuration](file:///Users/vijaysurineni/playwright/pwt-ent-frmwrk/src/config/environment.config.ts)
- [Secrets Configuration](file:///Users/vijaysurineni/playwright/pwt-ent-frmwrk/src/config/secrets.config.ts)
- [Test Users Data](file:///Users/vijaysurineni/playwright/pwt-ent-frmwrk/src/testdata/users.data.ts)
- [Main README](file:///Users/vijaysurineni/playwright/pwt-ent-frmwrk/README.md)

---

**Quick Reference:**

```bash
# Development
npm run test:dev        # All tests
npm run test:dev:ui     # UI tests only
npm run test:dev:api    # API tests only

# QA
npm run test:qa         # All tests
npm run test:qa:ui      # UI tests only
npm run test:qa:api     # API tests only
```
