

import { readFileSync } from 'fs';
import { test, expect } from '@playwright/test';
// Reads the JSON file and saves it  
let objects = readFileSync('./tests/Test_Data/WebOrder_Login_AllTCs.json')
const users = JSON.parse(objects);

for (const record of users) {
  test(`Web Order Login: @smoke ${record.test_case}`, async ({ page }) => {
    let result = record.exp_result;
    let uname = record.uname;
    await page.goto("https://demowebshop.tricentis.com/login");
    await page.getByRole('link', {name: 'Log in'}).click();
    await page.getByRole('textbox', { name: 'Email' }).fill(record.uname);
    await page.getByRole('textbox', { name: 'Password' }).fill(record.password);
    await page.getByRole('button', { name: 'Log in' }).click();
    
    
    switch (uname) {
        case "Credential Scenario":
            await expect(page.locator('.message-error li')).toHaveText(result)
            
            break;    
        
        case "Username Scenario":
            await expect(page.locator(".field-validation-error span")).toHaveText(result)

            break;
           
        case "" :
            await expect(page.getByRole('link', {name: 'Register'})).not.toHaveText(result)
            
            break;
    }
   
});
}