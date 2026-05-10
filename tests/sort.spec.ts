import { test } from '@playwright/test';

import { HomePage } from '../pages/HomePage';

test.describe('Sort Tests', () => {

  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {

    homePage = new HomePage(page);

    await homePage.gotoHome();

  });

  test('Sort Products A-Z',
    async () => {

    await homePage.sortAZ();

  });

  test('Sort Products Price High To Low',
    async () => {

    await homePage.sortPriceHighToLow();

  });

});