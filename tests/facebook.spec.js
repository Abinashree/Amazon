// import { test } from '@playwright/test';
// test.only('login facebook', async ({page})=>
//     {
//     // Open Facebook
//     await page.goto('https://www.facebook.com');
//     console.log(' Facebook opened');

//     // Fill Username/Email
//     await page.fill('.x1i10hfl', 'Shree');
//     console.log(' Username filled');

//     // Fill Password
//     await page.fill('#R_1hmkqsqppb6amH1', '09876');
//     console.log(' Password filled');
    
//     await page.getByRole ('button',{name :'log In'}).click();
    
//     // wair for 3  seconds
//     await page.waitForTimeout(8000);

//     // Take screenshot before login
//     await page.screenshot({ path: 'facebook_login.png', fullPage: true });
//     console.log(' Screenshot saved as facebook_login.png');

//     await page.close();
// })