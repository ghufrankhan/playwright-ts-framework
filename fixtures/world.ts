import { setWorldConstructor } from '@cucumber/cucumber';

import {
   chromium,
   Browser,
   BrowserContext,
   Page
} from '@playwright/test';

import { testConfig } from '../config/testConfig';
import { LoginPage } from '../pages/login.page';
import { BooksListPage } from '../pages/booksList.page';
import { BooksAddPage } from '../pages/booksAdd.page';
import { BooksEditPage } from '../pages/booksEdit.page';

export class CustomWorld {

   browser!: Browser;
   context!: BrowserContext;
   page!: Page;
   loginPage!: LoginPage;
   booksPage!: BooksListPage;
   booksAddPage!: BooksAddPage;
   booksEditPage!: BooksEditPage;

   async launchBrowser() {

      this.browser =
         await chromium.launch({
            headless: testConfig.headless
         });

      this.context =
         await this.browser.newContext();

      this.page =
         await this.context.newPage();

      this.loginPage = new LoginPage(this.page);
      this.booksPage = new BooksListPage(this.page);
      this.booksAddPage = new BooksAddPage(this.page);
      this.booksEditPage = new BooksEditPage(this.page);

   }

   async closeBrowser() {
      await this.browser.close();
   }

}

setWorldConstructor(
   CustomWorld
);