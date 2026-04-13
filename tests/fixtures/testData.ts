/**
 * Test data driven from JSON object
 * Each test case defines the project to navigate to and the card to verify
 */

export interface TestCase {
  id: number;
  description: string;
  project: string;
  cardTitle: string;
  expectedColumn: string;
  expectedTags: string[];
}

const testData: TestCase[] = [
  {
    id: 1,
    description: 'Verify Implement user authentication in To Do column of Web Application',
    project: 'Web Application',
    cardTitle: 'Implement user authentication',
    expectedColumn: 'To Do',
    expectedTags: ['Feature', 'High Priority'],
  },
  {
    id: 2,
    description: 'Verify Fix navigation bug in To Do column of Web Application',
    project: 'Web Application',
    cardTitle: 'Fix navigation bug',
    expectedColumn: 'To Do',
    expectedTags: ['Bug'],
  },
  {
    id: 3,
    description: 'Verify Design system updates in In Progress column of Web Application',
    project: 'Web Application',
    cardTitle: 'Design system updates',
    expectedColumn: 'In Progress',
    expectedTags: ['Design'],
  },
  {
    id: 4,
    description: 'Verify Push notification system in To Do column of Mobile Application',
    project: 'Mobile Application',
    cardTitle: 'Push notification system',
    expectedColumn: 'To Do',
    expectedTags: ['Feature'],
  },
  {
    id: 5,
    description: 'Verify Offline mode in In Progress column of Mobile Application',
    project: 'Mobile Application',
    cardTitle: 'Offline mode',
    expectedColumn: 'In Progress',
    expectedTags: ['Feature', 'High Priority'],
  },
  {
    id: 6,
    description: 'Verify App icon design in Done column of Mobile Application',
    project: 'Mobile Application',
    cardTitle: 'App icon design',
    expectedColumn: 'Done',
    expectedTags: ['Design'],
  },
];

export default testData;
