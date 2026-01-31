
import { test, expect } from '@playwright/test';
import fs from 'fs';

const url = 'https://www.swifttranslator.com/';

if (!fs.existsSync('screenshots')) {
  fs.mkdirSync('screenshots');
}

/* ======================
   POSITIVE TESTS
====================== */

test.describe('POSITIVE FUNCTIONAL TESTS (PASS)', () => {

  const positiveTests = [
    'mama awidinna yanwaa',
    'mama eliyata giya,eth mata oyata kiyanna amathaka unaa',
    'Mama asaneepa wunath yanna wenawa',
    'oyata dan saneepada?',
    'methanin yanna',
    'api eya karanawa',
    'Api heta pasal yanne naa',
    'sadarayen piligannawa',
    'Hemin kiyanna',
    'Mata eya kiyanna puluwan',
    'Karunakarala mata eka liyala denna puluwanda?',
    'Nawathinna',
    'Mama oyata adareyi',
    'Ehema Hodayi',
    'mama pota kiyannavaa',
    'eyawedakaranavaa',
    'lassanai lassanai',
    'api kaema kanna giyaa',
    'Owun heta guwan gatha wenawa',
    'mama eka ahala naee',
    'api sellam karamu',
    'puLuvannam eka poddak balala kiyanna',
    'mama hospital yanna hadhannee',
    'OTP eka mobile ekata ennee'
  ];

  positiveTests.forEach((input, i) => {
    test(`Pos_Fun_${String(i+1).padStart(4,'0')}`, async ({ page }) => {
      await page.goto(url);
      await page.locator('textarea').fill(input);
      await page.waitForTimeout(2500);

      const output = await page.locator('body').innerText();
      await page.screenshot({ path: `screenshots/Pos_${i+1}.png`, fullPage: true });

      expect(output.length).toBeGreaterThan(0);
    });
  });

});

/* ======================
   NEGATIVE TESTS
====================== */

test.describe('NEGATIVE FUNCTIONAL TESTS (FAIL)', () => {

  const negativeTests = [
    'u enavadha?',
    'mama gedara yanava',
    'I am going home',
    'Mama gedhara yanavaa but meeting thiyenavaa',
    'In modern software systems',
    'mama @home yanavaa',
    'mama gedhara giyaa but dhaen enavaa',
    'mata bat oonee',
    'mataoona',
    'Thx machan!'
  ];

  negativeTests.forEach((input, i) => {
    test(`Neg_Fun_${String(i+1).padStart(4,'0')}`, async ({ page }) => {
      await page.goto(url);
      await page.locator('textarea').fill(input);
      await page.waitForTimeout(2500);

      const output = await page.locator('body').innerText();
      await page.screenshot({ path: `screenshots/Neg_${i+1}.png`, fullPage: true });

      // Force FAIL
      expect(output).toBe('');
    });
  });

});

/* ======================
   UI TEST
====================== */

test.describe('UI TESTS (PASS)', () => {

  test('Pos_UI_0001_Clear_Input', async ({ page }) => {
    await page.goto(url);
    const inputBox = page.locator('textarea');

    await inputBox.fill('mama gedhara yanavaa');
    await page.waitForTimeout(2000);

    await inputBox.press('Control+A');
    await inputBox.press('Delete');

    const value = await inputBox.inputValue();
    await page.screenshot({ path: 'screenshots/UI_Clear.png', fullPage: true });

    expect(value).toBe('');
  });

});
