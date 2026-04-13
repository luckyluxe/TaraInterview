# Data-Driven Playwright Test Suite for Asana Demo App

A scalable, maintainable Playwright test suite that uses data-driven techniques to minimize code duplication and improve test management.

## Project Structure

```
├── playwright.config.js              # Playwright configuration
├── package.json                      # Dependencies and scripts
├── README.md                         # This file
├── tests/
│   ├── data-driven.spec.js          # Main test file
│   ├── fixtures/
│   │   ├── testData.js              # Test cases defined as JSON objects
│   │   └── loginCredentials.js      # Login credentials (Updated 12/2/24)
│   └── helpers/
│       ├── loginHelper.js           # Login automation logic
│       ├── navigationHelper.js      # Project navigation logic
│       └── cardVerificationHelper.js # Card verification logic
```

## Key Features

### 1. TypeScript Support
- Full type safety with TypeScript
- Interfaces for test data and configuration
- Better IDE support and code completion
- Compile-time error checking

### 2. Data-Driven Approach
- All test cases are defined in `tests/fixtures/testData.js` as a JSON array
- Each test case is automatically generated using `forEach()` loop
- Adding new test cases requires only updating the `testData` array

### 2. Modular Architecture
- **Login Helper**: Handles all login automation
- **Navigation Helper**: Manages project navigation
- **Card Verification Helper**: Verifies card details and tags
- **Test Data**: Centralized test case definitions

### 3. Scalability
- New test cases can be added without modifying test logic
- Helpers are reusable and can be extended for additional features
- Configuration is centralized in `playwright.config.js`

## Test Cases

The suite includes 6 comprehensive test cases:

| TC # | Project | Card | Column | Tags |
|------|---------|------|--------|------|
| 1 | Web Application | Implement user authentication | To Do | Feature, High Priority |
| 2 | Web Application | Fix navigation bug | To Do | Bug |
| 3 | Web Application | Design system updates | In Progress | Design |
| 4 | Mobile Application | Push notification system | To Do | Feature |
| 5 | Mobile Application | Offline mode | In Progress | Feature, High Priority |
| 6 | Mobile Application | App icon design | Done | Design |

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

3. Compile TypeScript (optional - Playwright handles this automatically):
```bash
npx tsc
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see the browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run a specific test
```bash
npx playwright test -g "TC1"
```

## Test Execution Flow

Each test follows this consistent flow:

1. **Login**: Authenticate with credentials from `loginCredentials.js`
2. **Navigate**: Go to the specified project
3. **Verify Card Position**: Confirm card is in the expected column
4. **Verify Tags**: Confirm all expected tags are present

## Login Credentials

**Demo App**: https://animated-gingersnap-8cf7f2.netlify.app/  
**Email**: admin  
**Password**: password123  
**Updated**: 12/2/24

## Adding New Test Cases

To add a new test case:

1. Open `tests/fixtures/testData.js`
2. Add a new object to the `testData` array:

```javascript
{
  id: 7,
  description: 'Your test description',
  project: 'Project Name',
  cardTitle: 'Card Title',
  expectedColumn: 'Column Name',
  expectedTags: ['Tag1', 'Tag2'],
}
```

3. Run the tests - the new test case will be automatically generated!

## Test Reports

After running tests, view the HTML report:

```bash
npx playwright show-report
```

## Benefits of This Approach

### 1. DRY (Don't Repeat Yourself)
- Test logic is written once and reused for all test cases
- Reduces maintenance burden

### 2. Easy Maintenance
- To fix an issue across all tests, modify the helper functions once
- Changes propagate to all test cases automatically

### 3. Scalability
- Add 10 new test cases without adding any new test code
- Simply extend the `testData` array

### 4. Clarity
- Each test case's expectations are clearly defined in one place
- Easy to understand what's being tested

### 5. Consistency
- All tests follow the same structure and assertions
- Predictable behavior across all test cases

## Troubleshooting

### Tests are failing due to element not found
- Selectors may need adjustment based on actual app structure
- Check `tests/helpers/cardVerificationHelper.js` and adjust XPath/CSS selectors

### Login is failing
- Verify credentials in `tests/fixtures/loginCredentials.js`
- Check the login form structure and adjust selectors in `tests/helpers/loginHelper.js`

### Navigation not working
- Update selectors in `tests/helpers/navigationHelper.js` to match actual project links

## Configuration

Key Playwright settings in `playwright.config.js`:

- **Base URL**: https://animated-gingersnap-8cf7f2.netlify.app/
- **Browsers**: Chromium and Firefox
- **Screenshot**: Captured on failure
- **Trace**: Recorded on retry
- **Reporter**: HTML report

## Best Practices

1. **Keep helpers focused**: Each helper should do one thing well
2. **Centralize data**: All test data should be in fixtures
3. **Use descriptive names**: Make test purposes clear
4. **Add comments**: Document complex logic
5. **Maintain DRY principle**: Extract reusable code into helpers

## Future Enhancements

- Add environment-specific configurations
- Implement parallel execution for faster test runs
- Add custom reports with screenshots
- Implement retry logic for flaky tests
- Add performance metrics tracking

## License

ISC
