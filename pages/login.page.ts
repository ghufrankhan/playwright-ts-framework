import { expect, Locator, Page } from '@playwright/test';
import { testConfig } from '../config/testConfig';

export class LoginPage {

  constructor(
    private page: Page
  ) {
    this.loginPageHeading = this.page.getByRole('heading', { name: 'Login' });
    this.usernameField = this.page.getByRole('textbox', { name: 'Enter your username' });
    this.passwordField = this.page.getByRole('textbox', { name: 'Enter your password' });
    this.loginButton = this.page.getByRole('button', { name: 'Submit login' });
    this.invalidLoginMessage = this.page.locator('.list-disc li');

    this.welcomeMessage = this.page.getByRole('heading', { name: 'Welcome, Admin!' });
  }

  loginPageHeading: Locator;
  usernameField: Locator;
  passwordField: Locator;
  loginButton: Locator;
  invalidLoginMessage: Locator;

  welcomeMessage: Locator;

  // Use initialTimeout for first navigation to login page, and timeout for other interactions
  public async navigateToLoginPage() {
    await this.page.goto(testConfig.baseUrl, { timeout: testConfig.initialTimeout });
    this.assertLoginPageHeader();
  }

  // Navigate to bookspage directly
  public async navigateToBooksPage() {
    await this.page.goto(testConfig.booksPageUrl);
  }

  // Assert login page header is visible
  public async assertLoginPageHeader() {
    await expect(this.loginPageHeading).toBeVisible({ timeout: testConfig.timeout });
  }

  // Will use username and password from testConfig for valid login
  public async loginWithValidCredentials() {
    await this.usernameField.fill(testConfig.username, { timeout: testConfig.initialTimeout });

    await this.passwordField.fill(testConfig.password);

    await this.loginButton.click();
  }

  // This function can be used for negative login tests with different username and password combinations
  public async loginWithInvalidCredentials(username: string, password: string) {
    // Handle 'null' string inputs by treating them as empty strings
    username = username === 'null' ? '' : username;
    password = password === 'null' ? '' : password;

    await this.usernameField.fill(username, { timeout: testConfig.initialTimeout });

    await this.passwordField.fill(password);

    await this.loginButton.click();
  }

  // Verify invalid login errors by comparing expected and actual error message lists
  public async verifyInvalidLogin(expectedErrors: string[]) {
    const actualErrorsList = (await this.invalidLoginMessage.allTextContents())
      .map((message) => message.trim())
      .filter(Boolean);

    const expectedErrorsList = expectedErrors
      .map((message) => message.trim())
      .filter(Boolean);

    await expect(actualErrorsList).toEqual(expectedErrorsList);
  }

  // Verify successful login by checking for welcome message
  public async verifyLogin() {
    await this.welcomeMessage.waitFor({ state: 'visible', timeout: testConfig.timeout });
  }
}