import { DataTable, Given, When, Then } from '@cucumber/cucumber';
import type { CustomWorld } from '../fixtures/world';
import { testConfig } from '../config/testConfig';

Given('I navigate to login page', { timeout: testConfig.initialTimeout }, async function (this: CustomWorld) {
    await this.loginPage.navigateToLoginPage();
}
);

Given('I navigate to books page directly', async function (this: CustomWorld) {
    await this.loginPage.navigateToBooksPage();
}
);

Then('I should be on the login page', async function (this: CustomWorld) {
    await this.loginPage.assertLoginPageHeader();
}
);

When('I login with valid credentials', { timeout: testConfig.initialTimeout }, async function (this: CustomWorld) {
    await this.loginPage.loginWithValidCredentials();
}
);

When('I login with username {string} and password {string}', async function (this: CustomWorld, username: string, password: string) {
    await this.loginPage.loginWithInvalidCredentials(username, password);
}
);

Then('I should see the following error messages:', async function (this: CustomWorld, dataTable: DataTable) {
    const expectedErrors = dataTable.raw().flatMap((row: string[]) =>
        row
            .flatMap((cell: string) => cell.split(','))
            .map((message: string) => message.trim())
            .filter(Boolean)
    );
    await this.loginPage.verifyInvalidLogin(expectedErrors);
}
);
