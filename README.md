# BDD Cucumber + Playwright Test Suite with Page Object Model

A scalable, maintainable test suite using BDD Cucumber with Gherkin feature files, Playwright for browser automation, and the Page Object Model for clean architecture.

## Project Structure

```
├── cucumber.js                          # Cucumber runner configuration
├── playwright.config.ts                 # Playwright configuration
├── package.json                         # Dependencies and scripts
├── tsconfig.json                        # TypeScript configuration
├── tests/
│   ├── features/
│   │   └── cardVerification.feature     # Gherkin scenarios (test data lives here)
│   ├── steps/
│   │   └── cardVerification.steps.ts    # Step definitions (thin glue layer)
│   ├── pages/
│   │   ├── LoginPage.ts                 # Page Object: login form
│   │   ├── DashboardPage.ts             # Page Object: sidebar navigation
│   │   └── BoardPage.ts                 # Page Object: card/column/tag verification
│   ├── hooks/
│   │   └── hooks.ts                     # Browser setup and teardown
│   └── fixtures/
│       └── loginCredentials.ts          # Login credentials config
```

## Architecture

### BDD with Gherkin
Test scenarios are written in plain English using Gherkin syntax. A `Scenario Outline` with an `Examples` table drives all 6 test cases from a single scenario template — no code duplication.

### Page Object Model (POM)
Each page of the application is represented by a class that encapsulates its selectors and actions:
- **LoginPage** — fills username/password and submits the login form
- **DashboardPage** — clicks project buttons in the sidebar
- **BoardPage** — verifies cards exist in the correct columns with expected tags

### Step Definitions
Thin glue code that maps Gherkin steps to page object methods. Step definitions contain no selectors or assertions — they only delegate to page objects.

### Hooks
Cucumber `Before`/`After` hooks manage the Playwright browser lifecycle, creating a fresh browser and page for each scenario.

## Test Cases

6 scenarios driven from the Gherkin Examples table:

| TC | Project | Card | Column | Tags |
|----|---------|------|--------|------|
| 1 | Web Application | Implement user authentication | To Do | Feature, High Priority |
| 2 | Web Application | Fix navigation bug | To Do | Bug |
| 3 | Web Application | Design system updates | In Progress | Design |
| 4 | Mobile Application | Push notification system | To Do | Feature |
| 5 | Mobile Application | Offline mode | In Progress | Feature, High Priority |
| 6 | Mobile Application | App icon design | Done | Design |

## Setup

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

```bash
npm install
npx playwright install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run with visible browser
```bash
npm run test:headed
```

### Dry run (validate feature files without executing)
```bash
npm run test:debug
```

## Test Execution Flow

Each scenario follows this flow:

1. **Given** I am logged into the Demo App → `LoginPage.login()`
2. **When** I navigate to the project → `DashboardPage.navigateToProject()`
3. **Then** I should see the card in the correct column → `BoardPage.verifyCardInColumn()`
4. **And** the card should have the expected tags → `BoardPage.verifyCardTags()`

## Adding New Test Cases

Add a new row to the Examples table in `tests/features/cardVerification.feature`:

```gherkin
Examples:
  | project            | card                          | column      | tags                   |
  | Web Application    | Implement user authentication | To Do       | Feature, High Priority |
  | Web Application    | Fix navigation bug            | To Do       | Bug                    |
  | Web Application    | Design system updates         | In Progress | Design                 |
  | Mobile Application | Push notification system      | To Do       | Feature                |
  | Mobile Application | Offline mode                  | In Progress | Feature, High Priority |
  | Mobile Application | App icon design               | Done        | Design                 |
  | New Project        | New card title                | To Do       | Tag1, Tag2             |
```

No code changes needed — Cucumber automatically generates a new scenario from the row.

## Login Credentials

- **Demo App**: https://animated-gingersnap-8cf7f2.netlify.app/
- **Username**: admin
- **Password**: password123

## Reports

After running tests, an HTML report is generated at `cucumber-report.html`.

## Troubleshooting

### Tests failing on card verification
- The board uses Tailwind CSS classes. If the DOM structure changes, update selectors in `tests/pages/BoardPage.ts`.

### Login failing
- Verify credentials in `tests/fixtures/loginCredentials.ts`
- Check form selectors in `tests/pages/LoginPage.ts`

### Navigation not working
- Update the project button selector in `tests/pages/DashboardPage.ts`

## License

ISC
