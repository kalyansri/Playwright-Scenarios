import { test, expect } from '@playwright/test';

test('Click on new site link', async({page})=>{
    // Navigate to the initial webpage
    await page.goto('https://dd-demo-tau.vercel.app/web_elements.html');

    await page.waitForTimeout(25000); // Wait for 25 seconds to ensure the page loads completely

    // Click on the link that opens a new tab
    await page.fill("//*[@id='textInputField']", 'Test Input');

    //await page.waitForTimeout(12000); // Wait for 12 seconds
    //click on the password input field
    await page.click("//*[@href='#2-password-input']")

    //click on the Email input link     
    await page.click("//a[normalize-space()='2. Password Input']")

    //click on the Number input link
    await page.click("//a[normalize-space()='4. Number Input']")

    //click on the Radio Buttons link
    await page.click ("//a[normalize-space()='5. Radio Buttons']")  

    //click on the checkboxes link using linktext
    await page.getByRole('link', {name: '6. Checkboxes'}).click();

    //click on the Dropdown link using partial linktext
    await page.getByRole('link', {name: '7. Dropdown'}).click();

    //click on the multi select dropdown link using partial linktext
    await page.click("//a[normalize-space()='8. Multi-Select']");

    //click on the Apple option in the multi select dropdown
    await page.click("//*[@id='multiSelectField']//option[@value='Apple']");

});