import { When, Then } from '@cucumber/cucumber';
import type { CustomWorld } from '../fixtures/world';

Then('I should see the Edit book details page', async function (this: CustomWorld) {
    await this.booksEditPage.verifyEditBookDetailsPageHeader();
}
);

When('I change the book title to {string}', async function (this: CustomWorld, title: string) {
    await this.booksEditPage.enterTitle(title);
}
);

When('I change the book author to {string}', async function (this: CustomWorld, author: string) {
    await this.booksEditPage.enterAuthor(author);
}
);

When('I change the genre to {string}', async function (this: CustomWorld, genre: string) {
    await this.booksEditPage.enterGenre(genre);
}
);

When('I change the ISBN to {string}', async function (this: CustomWorld, isbn: string) {
    await this.booksEditPage.enterISBN(isbn);
}
);

When('I change the publication date to tomorrows date', async function (this: CustomWorld) {
    await this.booksEditPage.enterPublicationDate();
}
);

When('I change the price to {string}', async function (this: CustomWorld, price: string) {
    const parsedPrice = Number.parseFloat(price);
    if (Number.isNaN(parsedPrice)) {
        throw new Error(`Invalid price value: ${price}`);
    }

    await this.booksEditPage.enterPrice(parsedPrice);
}
);

When('I click on the save changes button to save the edited book details', async function (this: CustomWorld) {
    await this.booksEditPage.clickSaveChanges();
}
);