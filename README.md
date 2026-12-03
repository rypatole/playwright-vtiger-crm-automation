# Playwright Vtiger CRM Automation

![Playwright Tests](https://img.shields.io/badge/Playwright-8%20Tests%20Passing-45ba4b?logo=playwright)

Enterprise-style UI automation framework built using **Playwright and TypeScript** for testing Vtiger CRM workflows.

The project demonstrates a maintainable automation architecture using **Page Object Model (POM), Playwright fixtures, dynamic test data, reusable business methods, positive and negative testing, test isolation, environment configuration, reporting, and CI/CD integration**.

---

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- Playwright Fixtures
- Dynamic Test Data Factory
- Git
- GitHub
- GitHub Actions
- HTML Test Reporting
- Visual Studio Code

---

## Framework Architecture

```text
Test Specifications
        │
        ▼
Playwright Fixtures
        │
        ├── LoginPage
        ├── LeadPage
        └── Test Data Factory
                │
                ▼
          Test Data Models
                │
                ▼
          Vtiger CRM Application
```

The framework follows a layered approach:

**Tests → Fixtures → Page Objects → Test Data → Application**

This keeps test cases focused on business scenarios while application-specific interaction logic remains encapsulated inside Page Objects.

---

## Project Structure

```text
playwright-vtiger-crm-automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── fixtures/
│   └── testFixtures.ts
│
├── pages/
│   ├── loginPage.ts
│   └── leadPage.ts
│
├── test-data/
│   ├── loginData.ts
│   ├── leadData.ts
│   └── leadDataFactory.ts
│
├── tests/
│   ├── login.spec.ts
│   ├── lead.spec.ts
│   └── vtiger-e2e.spec.ts
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## Automated Scenarios

### Login

- Valid login
- Invalid username
- Invalid password
- Invalid username and password

### Lead Management

- Create a lead
- Validate created lead
- Search for an existing lead
- Edit a lead
- Validate updated lead
- Delete a lead
- Validate deletion

### Negative Testing

- Prevent lead creation without Last Name
- Search for a non-existing lead and verify no results

---

## Key Framework Features

### Page Object Model

Application interactions are encapsulated inside dedicated Page Object classes.

Examples:

- `LoginPage`
- `LeadPage`

This reduces duplication and keeps test specifications focused on business workflows.

---

### Playwright Fixtures

Custom fixtures provide reusable framework objects and test data to test cases.

Example:

```typescript
test('Create lead', async ({ loginPage, leadPage, leadData }) => {
    // test scenario
});
```

This avoids repeatedly creating Page Object and test-data instances inside individual tests.

---

### Dynamic Test Data

Lead test data is generated dynamically using a data factory.

```typescript
const uniqueId = Date.now();
```

This prevents repeated test execution from using the same lead data.

Example:

```text
Patil_1760000000000
Moneykarma_1760000000000
```

---

### Test Isolation and Cleanup

The framework performs cleanup after lead-related tests using an `afterEach` hook.

This helps prevent test data created during execution from affecting subsequent test runs.

---

### Positive and Negative Testing

The framework includes both successful business workflows and validation/error scenarios.

This demonstrates testing beyond the happy path and verifies application behavior under invalid conditions.

---

## Environment Configuration

The application URL is configurable through the `BASE_URL` environment variable.

The default configuration is:

```text
http://localhost:100
```

The Playwright configuration uses:

```typescript
baseURL: process.env.BASE_URL || 'http://localhost:100'
```

This allows the same test suite to target different environments without changing the test cases.

Example:

```powershell
$env:BASE_URL="http://localhost:100"
npm test
```

For another accessible environment:

```powershell
$env:BASE_URL="http://test-environment"
npm test
```

---

## Prerequisites

To execute the complete UI test suite locally, the following are required:

- Node.js 20+
- npm
- Playwright
- Vtiger CRM 4.2 GA
- Vtiger CRM running and accessible through the configured `BASE_URL`

The current project uses:

```text
http://localhost:100
```

as the default application URL.

---

## How to Evaluate This Project

This repository is primarily designed as a **test automation framework and code-quality demonstration**.

The automated tests interact with a locally installed instance of **Vtiger CRM 4.2 GA**.

A reviewer does **not** need to have Vtiger CRM installed to evaluate the framework architecture and implementation.

The repository demonstrates:

- Page Object Model implementation
- Playwright fixtures
- Test-data factory
- Reusable business-level methods
- Positive and negative test scenarios
- Assertions and validation strategy
- Test isolation and cleanup
- Environment-based configuration
- Playwright configuration
- GitHub Actions workflow
- HTML reporting configuration

To execute the complete UI suite, Vtiger CRM must be available at the configured `BASE_URL`.

---

## Installation

Clone the repository and install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Execute Tests

Run the complete test suite:

```bash
npm test
```

Run a specific test file:

```bash
npx playwright test tests/login.spec.ts
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

---

## Test Reporting

The project uses the Playwright HTML reporter.

After execution, the report can be opened using:

```bash
npx playwright show-report
```

The framework is configured to capture:

- Screenshots on failure
- Traces on first retry
- Videos on failure/retry configuration

---

## CI/CD

The repository includes a GitHub Actions workflow:

```text
.github/workflows/playwright.yml
```

The workflow demonstrates:

- Source checkout
- Node.js setup
- Dependency installation
- Playwright browser installation
- Test execution
- Playwright report artifact upload

### Environment Consideration

The current Vtiger CRM application is a locally installed legacy application.

Therefore, a GitHub-hosted runner cannot directly access the developer's local:

```text
http://localhost:100
```

The GitHub Actions workflow is included to demonstrate CI/CD integration and environment-aware test execution.

For fully automated CI execution of the UI suite, Vtiger CRM would need to be deployed to an environment accessible by the GitHub Actions runner, or the workflow would need to use an execution environment with access to the application.

The automation framework itself is environment-independent through the `BASE_URL` configuration.

---

## Engineering Practices Demonstrated

This project demonstrates practical automation engineering practices including:

- Page Object Model
- Reusable business-level methods
- Custom Playwright fixtures
- Dynamic test data
- Test isolation and cleanup
- Positive and negative testing
- Environment-based configuration
- Business-focused assertions
- HTML reporting
- Failure artifacts
- Git version control
- GitHub repository management
- GitHub Actions workflow design

---

## Future Enhancements

Potential future improvements include:

- API automation
- Database validation
- Cross-browser execution
- Parallel execution optimization
- Environment-specific configuration
- Test tagging
- Enhanced CI/CD execution against a shared test environment
- API/UI test integration
- AI-assisted test generation and test analysis
- LLM evaluation and AI quality engineering capabilities

---

## Author

**Rohit Patole**

QA / Quality Engineering Professional with experience in:

- Software Testing
- Test Automation
- API Testing
- QA Leadership
- Agile / Scrum
- CI/CD
- Quality Engineering

This project is part of an ongoing transition toward **AI Quality Engineering and AI-driven test automation**.