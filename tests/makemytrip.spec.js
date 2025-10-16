import { test, expect } from '@playwright/test';

test('Click Flights tab on MakeMyTrip', async ({ page }) => {
  // Navigate to MakeMyTrip homepage
  await page.goto('https://www.makemytrip.com/');

   // Add assertions as needed 
    await expect(page).toHaveTitle(/MakeMyTrip - #1 Travel Website 50% OFF on Hotels, Flights & Holiday/);  

  await page.waitForTimeout(9000); // Wait for 9 seconds to ensure the page is fully loaded

  // Handle potential popups or overlays
  await page.waitForSelector("//*[@class='commonModal__close']", { timeout: 5000 });

  // await page.keyboard.press('Escape');

  // Click the close button
  await page.click('//span[@class="commonModal__close"]');

  // Click on the Flights tab
  await page.click('//*[@class="makeFlex font12 headerIconsGap"]//*[@class="menu_Flights"]');

  //click on the round trip button

  //await page.waitForSelector("//li[@data-cy='roundTrip']", { timeout: 5000 });
  await page.click("//li[@data-cy='roundTrip']");

// Optional: Verify selection
  const isSelected = await page.locator("//li[@data-cy='roundTrip']").getAttribute('class');
  console.log('Round Trip selected:', isSelected);

   // selecting from city
 
   await page.click('#fromCity');
  await page.fill("input[placeholder='From']", 'Mumbai');
  await page.click("//p[contains(text(),'Mumbai, India')]");

  // Select "To" city
  await page.click('#toCity');
  await page.fill("input[placeholder='To']", 'Delhi');
  await page.click("//p[contains(text(),'Delhi, India')]");

  // Departure Calendar
await page.waitForSelector('label[for="departure"]', { state: 'visible' });
await page.click('label[for="departure"]');
await page.click("//div[contains(@class,'DayPicker-Day') and not(contains(@class,'disabled')) and text()='10']");

// Select Return Date
await page.click("//label[@for='return']");
await page.click("//div[contains(@class,'DayPicker-Day') and not(contains(@class,'disabled')) and text()='15']");

// Click Search
await page.click("a[data-cy='submit']");

// Wait for results to load
await page.waitForSelector('.listingCard');

// Verify that results are displayed
const results = await page.$$('.listingCard');
console.log(`Number of flight options found: ${results.length}`);
expect(results.length).toBeGreaterThan(0);  


}); 