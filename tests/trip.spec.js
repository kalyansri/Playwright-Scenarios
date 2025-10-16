//click on the pop dialog box when  site opens

import {test, expect} from '@playwright/test';

test('Click Flights tab on MakeMyTrip', async ({page}) => {
  // Navigate to MakeMyTrip homepage
  await page.goto('https://www.makemytrip.com/');   

  

    await page.waitForTimeout(3000); // Wait for 3 seconds to ensure the page loads completely

    await page.locator("//input[@placeholder='Enter Mobile Number']").fill('9876543210');

    await page.click("//*[@class='capText font16']");
});