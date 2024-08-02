module.exports = async (page) => {
  await require('./frameSetup')(page);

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
