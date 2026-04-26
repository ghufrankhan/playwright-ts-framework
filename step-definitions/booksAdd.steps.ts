import { When, Then } from '@cucumber/cucumber';
import type { CustomWorld } from '../fixtures/world';

Then('I should see the Add a New Book page', async function (this: CustomWorld) {
    await this.booksAddPage.verifyAddBooksPageHeader();
}
);

When('I enter the book title {string}', async function (this: CustomWorld, title: string) {
    await this.booksAddPage.enterTitle(title);
}
);

When('I enter the book author {string}', async function (this: CustomWorld, author: string) {
    await this.booksAddPage.enterAuthor(author);
}
);

When('I select the genre {string}', async function (this: CustomWorld, genre: string) {
    await this.booksAddPage.selectGenreByText(genre);
}
);

When('I enter the ISBN {string}', async function (this: CustomWorld, isbn: string) {
    await this.booksAddPage.enterISBN(isbn);
}
);

When('I enter the todays date in the publication date field', async function (this: CustomWorld) {
    await this.booksAddPage.enterPublicationDate();
}
);

When('I enter the book price of {string}', async function (this: CustomWorld, price: string) {
    const parsedPrice = Number.parseFloat(price);
    if (Number.isNaN(parsedPrice)) {
        throw new Error(`Invalid price value: ${price}`);
    }

    await this.booksAddPage.enterPrice(parsedPrice);
}
);

When('I click on the add book button to add a new book', async function (this: CustomWorld) {
    await this.booksAddPage.clickAddBookButton();
}
);