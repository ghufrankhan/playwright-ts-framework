import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import '../fixtures/world';
import type { CustomWorld } from '../fixtures/world';
import { testConfig } from '../config/testConfig';

setDefaultTimeout(testConfig.timeout);

Before({ timeout: testConfig.initialTimeout }, async function (this: CustomWorld) {
    await this.launchBrowser();

    this.page.setDefaultTimeout(testConfig.timeout);
    this.page.setDefaultNavigationTimeout(testConfig.timeout);
});

After(async function (this: CustomWorld) {
    await this.closeBrowser();
});