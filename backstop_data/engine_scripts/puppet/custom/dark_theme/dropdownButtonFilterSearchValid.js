module.exports = async (page) => {
  await require('./frameSetup')(page);

  // New Storybook
  // changing to dark theme
  let pBody = await page.waitForSelector('body[class*="sb-main-padded sb-show-main"]');
  await pBody.evaluate((el) => el.classList.add('dark'));

  //await page.waitForSelector('.icon-keyboard_arrow_down');
  await page.click('.icon-keyboard_arrow_down');

  const inputSearch = 'div[data-baseweb="input"] div[data-baseweb="base-input"] input';
  //await page.waitForSelector(inputSearch);

  //await page.click(inputSearch);
  //await page.$eval(inputSearch, el => (el.value = '2003'));

  await page.click(inputSearch);
  await page.keyboard.type('base');

  // note: all waitFor were giving errors, but they are good practices.
};
