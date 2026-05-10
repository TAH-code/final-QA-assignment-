import { defineConfig, devices } from '@playwright/test';

import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

  testDir: './tests',

  timeout: 30000,

  fullyParallel: true,

  use: {

    baseURL: process.env.BASE_URL,

    headless: false,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure'

  },

  projects: [

    {
      name: 'setup',

      testMatch: /.*auth\.setup\.ts/
    },
       {
      name: 'Safari',

      use: {
        ...devices['Desktop Safari'],
        storageState: 'auth.json'
      },

      dependencies: ['setup']
    },
    {
      name: 'Google Chrome',

      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        storageState: 'auth.json'
      },

      dependencies: ['setup']
    }

  ]

});