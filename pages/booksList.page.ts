import { expect, Locator, Page } from '@playwright/test';
import { testConfig } from '../config/testConfig';
import { getBookRow } from '../scripts/helpers';

export class BooksListPage {

  constructor(
    private page: Page
  ) {
    this.welcomeMessage = this.page.getByRole('heading', { name: 'Welcome, Admin!' });
    this.logoutButton = this.page.getByRole('button', { name: 'Log Out' });
    this.addBookButton = this.page.getByRole('button', { name: 'Add Book' });
    this.lastEditButton = this.page.getByRole('button', { name: 'Edit' }).last();
    this.lastDeleteButton = this.page.getByRole('button', { name: 'Delete' }).last();
    this.totalBooksCount = this.page.getByRole('heading', { name: 'Total Book Titles:' });
  }

  welcomeMessage: Locator;
  logoutButton: Locator;
  addBookButton: Locator;
  totalBooksCount: Locator;
  lastEditButton: Locator;
  lastDeleteButton: Locator;

  // Verify successful login by checking for welcome message
  public async verifyLogin() {
    await this.welcomeMessage.waitFor({ state: 'visible', timeout: testConfig.timeout });
  }

  // Click logout button to return to login page
  public async clickLogoutButton() {
    await this.logoutButton.click();
  }

  // Click on the Edit button for a specific row in the books table
  public async clickEditButton(row: number) {
    let editButton: Locator;
    // For row 1, use the first edit button without adjusting the index
    if (row === 1) {
      editButton = this.page.getByRole('button', { name: 'Edit' }).first();
      // For row numbers greater than 1, adjust the index by subtracting 1
    } else if (row > 1) {
      editButton = this.page.getByRole('button', { name: 'Edit' }).nth(row - 1);
    } else {
      throw new Error('Invalid row number. Row number should be 1 or greater.');
    }
    await editButton.click();
  }

  // Click on the Delete button for a specific row in the books table
  public async clickDeleteButton(row: number) {
    let deleteButton: Locator;
    // For row 1, use the first delete button without adjusting the index
    if (row === 1) {
      deleteButton = this.page.getByRole('button', { name: 'Delete' }).first();
      // For row numbers greater than 1, adjust the index by subtracting 1
    } else if (row > 1) {
      deleteButton = this.page.getByRole('button', { name: 'Delete' }).nth(row - 1);
    } else {
      throw new Error('Invalid row number');
    }
    await deleteButton.click();
  }

  // Click Edit button for the last row in the books table
  public async clickEditButtonForLastRow() {
    await this.lastEditButton.click();
  }

  // Click Delete button for the last row in the books table
  public async clickDeleteButtonForLastRow() {
    await this.lastDeleteButton.click();
  }

  // Click on the Add Book button to navigate to the add book form
  public async clickAddBookButton() {
    await this.addBookButton.click();
  }

  // Assert that the total books count matches the expected count
  public async verifyTotalBooksCount(expectedCount: number) {
    const text = await this.totalBooksCount.textContent();
    const actualCount = parseInt(text!.replace('Total Book Titles: ', '').trim(), 10);
    expect(actualCount).toBe(expectedCount);
  }

  //Verify the title in a given row
  public async verifyTitleInRow(row: number, expectedTitle: string) {
    await expect(getBookRow(this.page, row).locator('td').first()).toHaveText(expectedTitle);
  }

  // Verify the author in a given row
  public async verifyAuthorInRow(row: number, expectedAuthor: string) {
    await expect(getBookRow(this.page, row).locator('td').nth(1)).toHaveText(expectedAuthor);
  }

  // Verify the genre in a given row
  public async verifyGenreInRow(row: number, expectedGenre: string) {
    await expect(getBookRow(this.page, row).locator('td').nth(2)).toHaveText(expectedGenre);
  }

  // Verify the ISBN in a given row
  public async verifyISBNInRow(row: number, expectedISBN: string) {
    await expect(getBookRow(this.page, row).locator('td').nth(3)).toHaveText(expectedISBN);
  }

  // Verify the publication date in a given row
  public async verifyPublicationDateInRow(row: number, expectedDate: string) {
    await expect(getBookRow(this.page, row).locator('td').nth(4)).toHaveText(expectedDate);
  }

  // Verify the price in a given row
  public async verifyPriceInRow(row: number, expectedPrice: string | number) {
    const expectedPriceText = expectedPrice.toString();

    await expect(getBookRow(this.page, row).locator('td').nth(5)).toHaveText(expectedPriceText);
  }
}