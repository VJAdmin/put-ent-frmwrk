# Contributing Guidelines

Thank you for considering contributing to the Enterprise Playwright Test Automation Framework! This document provides guidelines and best practices for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Pull Request Process](#pull-request-process)
- [Commit Message Guidelines](#commit-message-guidelines)

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Maintain professionalism

## Getting Started

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone <your-fork-url>
   cd pwt-ent-frmwrk
   ```
3. **Install dependencies**
   ```bash
   npm install
   ```
4. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### 1. Before You Start

- Check existing issues and PRs
- Discuss major changes in an issue first
- Ensure your local environment is set up correctly

### 2. Making Changes

- Follow the coding standards
- Write tests for new features
- Update documentation
- Keep commits atomic and focused

### 3. Testing Your Changes

```bash
# Run all tests
npm test

# Run linting
npm run lint

# Run specific tests
npm run test:ui
npm run test:api
```

### 4. Submitting Changes

- Push to your fork
- Create a pull request
- Fill out the PR template
- Wait for review

## Coding Standards

### TypeScript

- Use TypeScript for all code
- Enable strict mode
- Define proper types and interfaces
- Avoid `any` type unless absolutely necessary

### Naming Conventions

- **Classes**: PascalCase (e.g., `LoginPage`, `ApiUtil`)
- **Methods/Functions**: camelCase (e.g., `clickButton`, `getUserData`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_RETRIES`, `API_TIMEOUT`)
- **Files**: kebab-case for utilities, PascalCase for classes (e.g., `api.util.ts`, `LoginPage.ts`)

### Code Style

```typescript
// Good
export class LoginPage extends BasePage {
  private readonly emailInput: Locator;
  
  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('[data-testid="email"]');
  }
  
  async enterEmail(email: string): Promise<void> {
    await this.fill(this.emailInput, email, 'email field');
  }
}

// Bad
export class loginpage {
  emailInput;
  
  constructor(page) {
    this.emailInput = page.locator('#email');
  }
  
  enterEmail(email) {
    this.emailInput.fill(email);
  }
}
```

### File Organization

- One class per file
- Group related files in directories
- Use index files for exports when appropriate
- Keep files focused and cohesive

### Comments

```typescript
/**
 * Login to the application
 * @param email - User email address
 * @param password - User password
 */
async login(email: string, password: string): Promise<void> {
  await this.enterEmail(email);
  await this.enterPassword(password);
  await this.clickLogin();
}
```

## Testing Guidelines

### Test Structure

```typescript
test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup
  });

  test('should do something specific', async ({ loginPage }) => {
    // Arrange
    const testData = { /* ... */ };
    
    // Act
    await loginPage.performAction(testData);
    
    // Assert
    await expect(page).toHaveURL(/expected-url/);
  });

  test.afterEach(async ({ page }) => {
    // Cleanup
  });
});
```

### Test Best Practices

1. **Use Descriptive Names**: Test names should clearly describe what is being tested
2. **Follow AAA Pattern**: Arrange, Act, Assert
3. **Keep Tests Independent**: Each test should be able to run independently
4. **Use Fixtures**: Leverage custom fixtures for common setup
5. **Avoid Hard Waits**: Use Playwright's auto-waiting
6. **Use Data-Testid**: Prefer `data-testid` attributes for selectors
7. **Clean Up**: Ensure proper cleanup after tests

### Page Object Guidelines

1. **Extend BasePage**: All page objects should extend `BasePage`
2. **Define Locators as Properties**: Keep locators at the top of the class
3. **Use Descriptive Method Names**: Methods should clearly indicate their action
4. **Add Logging**: Use the logger utility for important actions
5. **Handle Errors**: Implement proper error handling

### API Testing Guidelines

1. **Use ApiUtil**: Leverage the API utility class
2. **Validate Status Codes**: Always check response status
3. **Validate Response Schema**: Ensure response structure is correct
4. **Handle Authentication**: Properly manage auth tokens
5. **Test Error Cases**: Include negative test scenarios

## Pull Request Process

### 1. Before Submitting

- [ ] Code follows the style guidelines
- [ ] Tests pass locally
- [ ] New tests added for new features
- [ ] Documentation updated
- [ ] No console errors or warnings
- [ ] Commits are clean and descriptive

### 2. PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass locally
- [ ] New tests added
- [ ] Manual testing performed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No new warnings
```

### 3. Review Process

- At least one approval required
- Address all review comments
- Keep PR focused and small
- Be responsive to feedback

### 4. Merging

- Squash commits if needed
- Update changelog
- Delete branch after merge

## Commit Message Guidelines

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, etc.)
- **refactor**: Code refactoring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples

```
feat(api): add retry mechanism for API calls

Implemented exponential backoff retry logic for API requests
to handle transient failures.

Closes #123
```

```
fix(login): resolve issue with password field validation

The password field was not properly validating special characters.
Updated regex pattern to include all required special characters.

Fixes #456
```

## Adding New Features

### 1. New Page Object

1. Create file in `src/pages/`
2. Extend `BasePage`
3. Define locators and methods
4. Add to fixtures if needed
5. Write tests
6. Update documentation

### 2. New Utility

1. Create file in `src/utils/`
2. Implement utility class
3. Add unit tests
4. Document usage
5. Update README

### 3. New Test Suite

1. Create file in `tests/ui/` or `tests/api/`
2. Import required fixtures
3. Write test cases
4. Ensure tests pass
5. Update test documentation

## Documentation

### What to Document

- New features
- API changes
- Configuration changes
- Breaking changes
- Migration guides

### Where to Document

- **README.md**: High-level overview and usage
- **ARCHITECTURE.md**: Design and architecture
- **Inline comments**: Complex logic
- **JSDoc**: Public APIs

## Questions?

- Open an issue for questions
- Join our discussion forum
- Contact maintainers

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (ISC).

---

Thank you for contributing! 🎉
