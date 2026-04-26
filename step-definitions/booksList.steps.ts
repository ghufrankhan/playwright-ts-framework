import { When, Then } from '@cucumber/cucumber';
import type { CustomWorld } from '../fixtures/world';
import { getUkDateString, getTomorrowsUkDateString } from '../scripts/helpers';

Then('I should see the welcome message', async function (this: CustomWorld) {
    await this.loginPage.verifyLogin();
}
);

When('I click the logout button', async function (this: CustomWorld) {
    await this.booksPage.clickLogoutButton();
}
);

When('I click on the add book button', async function (this: CustomWorld) {
    await this.booksPage.addBookButton.click();
}
);

When('I click on the delete button for row: {int}', async function (this: CustomWorld, row: number) {
    await this.booksPage.clickDeleteButton(row);
}
);

When('I click on the edit button for row: {int}', async function (this: CustomWorld, row: number) {
    await this.booksPage.clickEditButton(row);
}
);

When('I click on the delete button for the last row', async function (this: CustomWorld) {
    await this.booksPage.clickDeleteButtonForLastRow();
}
);

Then('I should see the total books count as {int}', async function (this: CustomWorld, expectedCount: number) {
    await this.booksPage.verifyTotalBooksCount(expectedCount);
}
);

Then('the book title for row {int} should be {string}', async function (this: CustomWorld, row: number, expectedTitle: string) {
    await this.booksPage.verifyTitleInRow(row, expectedTitle);
}
);

Then('the book author for row {int} should be {string}', async function (this: CustomWorld, row: number, expectedAuthor: string) {
    await this.booksPage.verifyAuthorInRow(row, expectedAuthor);
}
);

Then('the genre for row {int} should be {string}', async function (this: CustomWorld, row: number, expectedGenre: string) {
    await this.booksPage.verifyGenreInRow(row, expectedGenre);
}
);

Then('the ISBN for row {int} should be {string}', async function (this: CustomWorld, row: number, expectedISBN: string) {
    await this.booksPage.verifyISBNInRow(row, expectedISBN);
}
);

Then('the publication date for row {int} should be todays date', async function (this: CustomWorld, row: number) {
    const expectedDate = getUkDateString();

    await this.booksPage.verifyPublicationDateInRow(row, expectedDate);
}
);

Then('the publication date for row {int} should be tomorrows date', async function (this: CustomWorld, row: number) {
    const expectedDate = getTomorrowsUkDateString();

    await this.booksPage.verifyPublicationDateInRow(row, expectedDate);
}
);

Then('the price for row {int} should be {string}', async function (this: CustomWorld, row: number, expectedPrice: string) {
    await this.booksPage.verifyPriceInRow(row, expectedPrice);
}
);