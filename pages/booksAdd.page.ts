import { expect, Locator, Page } from '@playwright/test';
import { testConfig } from '../config/testConfig';
import { enterUkDateInSegmentedInput } from '../scripts/helpers';

export class BooksAddPage {

  constructor(
    private page: Page
  ) {
    this.addBooksHeader = this.page.getByRole('heading', { name: 'Add a New Book' })
    this.titleField = this.page.getByRole('textbox', { name: 'Title' });
    this.authorField = this.page.getByRole('textbox', { name: 'Author' });
    this.genreDropdown = this.page.getByLabel('Genre:');
    this.isbnField = this.page.getByRole('textbox', { name: 'ISBN' });
    this.publishDateField = this.page.getByRole('textbox', { name: 'Publication Date:' });
    this.priceField = this.page.getByRole('textbox', { name: 'Price:' });
    this.AddBookButton = this.page.getByRole('button', { name: 'Submit Add New Book Form' });
  }

  addBooksHeader: Locator;
  titleField: Locator;
  authorField: Locator;
  genreDropdown: Locator;
  isbnField: Locator;
  publishDateField: Locator;
  priceField: Locator;
  AddBookButton: Locator;

  // Verify Add Books page header is visible
  public async verifyAddBooksPageHeader() {
    await expect(this.addBooksHeader).toBeVisible({ timeout: testConfig.timeout });
  }

  // Enter title
  public async enterTitle(title: string) {
    await this.titleField.fill(title);
  }

  // Enter author
  public async enterAuthor(author: string) {
    await this.authorField.fill(author);
  }

  // Select an item from the genre dropdown by visible text
  public async selectGenreByText(genre: string) {
    const genreToSelect = genre.trim();
    if (!genreToSelect) {
      return;
    }

    await this.genreDropdown.selectOption({ label: genreToSelect });
  }

  // Enter ISBN
  public async enterISBN(isbn: string) {
    await this.isbnField.fill(isbn);
  }

  // Enter publication date
  public async enterPublicationDate(date: Date = new Date()) {
    await enterUkDateInSegmentedInput(this.publishDateField, date);
  }

  // Enter price
  public async enterPrice(price: number) {
    await this.priceField.fill(price.toString());
  }

  // Click on Add Book button to submit the form
  public async clickAddBookButton() {
    await this.AddBookButton.click();
  }
}