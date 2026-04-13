import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { BoardPage } from '../pages/BoardPage';

Given('I am logged into the Demo App', async function () {
  const loginPage = new LoginPage(this.page);
  await loginPage.login();
});

When('I navigate to the {string} project', async function (projectName: string) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.navigateToProject(projectName);
});

Then('I should see {string} in the {string} column', async function (cardTitle: string, columnName: string) {
  const boardPage = new BoardPage(this.page);
  await boardPage.verifyCardInColumn(cardTitle, columnName);
});

Then('the card {string} should have tags {string}', async function (cardTitle: string, tags: string) {
  const boardPage = new BoardPage(this.page);
  await boardPage.verifyCardTags(cardTitle, tags);
});
