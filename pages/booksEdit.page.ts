import { expect, Locator, Page } from '@playwright/test';
import { testConfig } from '../config/testConfig';
import { enterUkDateInSegmentedInput } from '../scripts/helpers';

export class BooksEditPage {

  constructor(
    private page: Page
  ) {
    this.editBooksHeader = this.page.getByRole('heading', { name: 'Edit book details' })
    this.titleField = this.page.locator('input[name="title"]');
    this.authorField = this.page.locator('input[name="author"]');
    this.genreField = this.page.locator('input[name="genre"]');
    this.isbnField = this.page.locator('input[name="isbn"]');
    this.publishDateField = this.page.locator('input[name="publicationDate"]');
    this.priceField = this.page.locator('input[name="price"]');
    this.saveChanges = this.page.getByRole('button', { name: 'Save Changes' });
  }

  editBooksHeader: Locator;
  titleField: Locator;
  authorField: Locator;
  genreField: Locator;
  isbnField: Locator;
  publishDateField: Locator;
  priceField: Locator;
  saveChanges: Locator;

  // Verify Edit book details page header is visible
  public async verifyEditBookDetailsPageHeader() {
    await expect(this.editBooksHeader).toBeVisible({ timeout: testConfig.timeout });
  }

  // Enter title
  public async enterTitle(title: string) {
    await this.titleField.fill(title);
  }

  // Enter author
  public async enterAuthor(author: string) {
    await this.authorField.fill(author);
  }

  // Enter genre
  public async enterGenre(genre: string) {
    await this.genreField.fill(genre);
  }

  // Enter ISBN
  public async enterISBN(isbn: string) {
    await this.isbnField.fill(isbn);
  }

  // Enter publication date for tomorrow
  public async enterPublicationDate(date?: Date) {
    const tomorrowsDate = new Date();
    tomorrowsDate.setDate(tomorrowsDate.getDate() + 1);

    await enterUkDateInSegmentedInput(this.publishDateField, tomorrowsDate);
  }

  // Enter price
  public async enterPrice(price: number) {
    await this.priceField.fill(price.toString());
  }

  // Click on Save Changes button to submit the form
  public async clickSaveChanges() {
    await this.saveChanges.click();
  }
}