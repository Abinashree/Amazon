import { test, expect } from '@playwright/test';

test('Myntra Kids T-Shirt', async ({ page }) => {
   console.log(receive);

  //mouseover kids
  await page.locator('//a[@data-group="kids"]').hover()

  //clicks on T-shirts
  await page.locator('a[href="/boy-tshirts"]').click()
  await page.waitForLoadState();

  //number of t-shirts
  const value = page.locator('//li[@class="product-base"]');
  const Total = await value.count("");
  console.log(Total);

  //print each price
  const prices = await page.locator('//span[@class="product-discountedPrice"]').allTextContents();
  console.log(prices);

  //print each price without 'RS.'
  const TotalPrices = prices.map(prices => prices.replace('Rs.', '').trim());
  console.log(TotalPrices);

  //minimum price
  const minValue = Math.min(...TotalPrices);
  console.log("Minimum price:", minValue);

  //product name of minimum price
  const minValueName = await page.locator('//li[@class="product-base"]//descendant::span[@class="product-discountedPrice" and text() = "188"]//ancestor::li[@class="product-base"]//descendant::h3').allTextContents();
  console.log('Minimum Value Product Name:', minValueName);

  //convert array to string
  const string=minValueName.toString();
  console.log(string);
  
})
test.only('Myntra women',async ({page}) => {

  // go to website
  await page.goto('https://www.myntra.com/');

  //navigate women
  await page.locator('//a[@class="desktop-main" and text()="Women"]').hover();
  await page.waitForTimeout(3000);

  // click saree
  await page.locator('//a[@href="/saree" and text()="Sarees"]').click();
  await page.waitForLoadState();

  //select checkbox
  let select= await page.locator('//ul[@class="gender-list"]//descendant::label[@class="common-customRadio gender-label"]')
  for (let i = 0; i < count; i++) {
    const text = await select.nth(i).textContent();

    if (text.includes("women")) { 
        await select.nth(i).click();
        break;
  }
  }
})