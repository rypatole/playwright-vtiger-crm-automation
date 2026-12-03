# Playwright Vtiger CRM Automation

![Playwright Tests](https://img.shields.io/badge/Playwright-8%20Tests%20Passing-45ba4b?logo=playwright)

End-to-end UI test automation framework built using **Playwright and TypeScript** for testing core workflows in Vtiger CRM.

The project demonstrates an enterprise-style automation approach using **Page Object Model (POM), Playwright fixtures, dynamic test data, positive and negative testing, test isolation, and HTML reporting**.

## 🚀 Key Features

- Playwright-based browser automation
- TypeScript implementation
- Page Object Model (POM)
- Custom Playwright fixtures
- Dynamic test data generation
- Positive and negative test scenarios
- CRUD workflow automation
- Reusable page-level actions and assertions
- Test data separation from test logic
- Automatic test-data cleanup
- HTML test reporting
- Screenshot, video and trace configuration for failures/retries
- Git-based version control

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation and test execution |
| TypeScript | Programming language |
| Node.js | Runtime and package management |
| Git | Version control |
| GitHub | Source code repository |
| VS Code | Development environment |
| Vtiger CRM 4.2 GA | Application under test |

## 📁 Project Structure

```text
playwright-vtiger-crm-automation/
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
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

## 🧱 Framework Architecture

The framework follows a layered architecture:

```text
Test Specification
       │
       ▼
Playwright Fixtures
       │
       ▼
Page Objects
       │
       ▼
Test Data / Data Factory
       │
       ▼
Vtiger CRM Application
```

### Test Layer

Contains business-level test scenarios and validations.

### Fixture Layer

`testFixtures.ts` provides reusable instances of:

- LoginPage
- LeadPage
- Lead test data

This keeps test specifications clean and reduces repetitive setup code.

### Page Object Layer

Page classes encapsulate:

- Locators
- Page interactions
- Reusable workflows
- Page-level validations

This separates application interaction logic from test scenarios.

### Test Data Layer

Test data is maintained separately from test logic.

`leadDataFactory.ts` generates unique lead information for each test execution, reducing the possibility of test-data collisions.

## 🧪 Automated Test Scenarios

### Login

- Successful login with valid credentials
- Login failure with invalid password
- Login failure with invalid username
- Login failure with invalid username and password

### Lead Management

- Create a new lead
- Validate created lead details
- Search for an existing lead
- Edit an existing lead
- Validate updated lead information
- Delete a lead
- Validate successful deletion
- Attempt to create a lead without a last name
- Search for a non-existing lead

## 🔄 End-to-End CRUD Workflow

The primary lead-management test validates the complete workflow:

```text
Create Lead
    ↓
Validate Lead
    ↓
Search Lead
    ↓
Edit Lead
    ↓
Validate Update
    ↓
Delete Lead
    ↓
Validate Deletion
```

## 🧹 Test Isolation & Cleanup

The framework generates unique test data using a timestamp-based data factory.

Example:

```text
Patil_1764750000000
Moneykarma_1764750000000
```

The framework also performs cleanup after lead-management tests to prevent test data from accumulating in the application.

This makes repeated test execution more reliable.

## ▶️ Installation

Clone the repository and navigate to the project directory:

```bash
git clone <repository-url>
cd playwright-vtiger-crm-automation
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## ▶️ Running Tests

Run the complete test suite:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/lead.spec.ts
```

Run the login tests:

```bash
npx playwright test tests/login.spec.ts
```

## 📊 Test Reporting

The framework uses the Playwright HTML reporter.

After execution, open the report using:

```bash
npx playwright show-report
```

The report provides:

- Test execution status
- Execution duration
- Test-level details
- Failure information
- Screenshots/videos/traces when configured and available

### Current Test Status

Latest local execution:

```text
Total Tests: 8
Passed:       8
Failed:       0
Flaky:        0
Skipped:      0
Execution:    ~28.7 seconds
```

## ⚙️ Playwright Configuration

The framework is configured with:

- Base URL
- HTML reporting
- Retry support in CI
- Single worker in CI
- Trace collection on first retry
- Screenshots on failure
- Video retention on failure

This configuration is defined in:

```text
playwright.config.ts
```

## 🔐 Test Data & Configuration

Test data is separated from test implementation.

Sensitive or environment-specific values should not be committed to Git.

The repository excludes environment files through `.gitignore`:

```text
.env
```

## 🎯 Engineering Practices Demonstrated

This project demonstrates several practices relevant to modern Quality Engineering:

- Maintainable Page Object Model
- Reusable Playwright fixtures
- Separation of test data and test logic
- Dynamic test-data generation
- Positive and negative testing
- End-to-end business workflow validation
- Test isolation and cleanup
- Reusable page-level assertions
- Failure diagnostics
- Git-based version control
- Automated test reporting

## 🚧 Future Enhancements

Planned improvements include:

- GitHub Actions CI/CD integration
- API automation
- Cross-browser execution
- Environment-based configuration
- Parallel execution strategy
- Enhanced test tagging
- API/UI hybrid test coverage
- AI-assisted test generation and analysis
- LLM evaluation and AI quality engineering capabilities

## 👤 Author

**Rohit Patole**

QA / Quality Engineering professional with extensive experience in software testing, test automation, QA leadership, and end-to-end delivery.

This project is part of a broader transition toward **AI Quality Engineering and AI-driven test automation**.

---

⭐ If you find this project useful, consider giving the repository a star.