/*open the rediff.com
2)verify the page title
3)click on create account link.
4)verify the page title -Rediffmail Free Unlimited Storage
lect Thailand from country dropdown.*/

import {test, expect} from '@playwright/test'
test('Rediffmail account creation',async({page})=>{
    await page.goto('https://www.rediff.com/')
    await page.waitForTimeout(3000)
    await expect(page).toHaveTitle('Rediff.com: News | Rediffmail | Stock Quotes | Rediff Gurus')
    await page.click('text=Create Account')
    await expect(page).toHaveTitle('Rediffmail Free Unlimited Storage')
    //await page.selectOption('select[name="country"]', { index: 1 });
    await page.selectOption("//select[@id='country']", { value: '208' });
})