import { defineConfig } from '@playwright/test';
import { testConfig } from './config/testConfig';

export default defineConfig({

 timeout: testConfig.timeout,

 use: {
   browserName: 'chromium',
   headless: testConfig.headless,
   screenshot: 'only-on-failure',
   video: 'retain-on-failure',
   trace: 'on-first-retry'
 },

 reporter: [
   ['list'],
   ['html']
 ]

});