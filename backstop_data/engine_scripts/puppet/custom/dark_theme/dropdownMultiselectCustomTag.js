module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  // New Storybook
  // changing to dark theme
  let pBody = await page.waitForSelector('body[class*="sb-main-padded sb-show-main"]');
  await pBody.evaluate((el) => el.classList.add('dark'));

  const inputSearch = '#root input';
  await page.click(inputSearch);
  await page.keyboard.type('CustomTag');
  await page.click('div[data-epo="epo-dropdown-option-content"] span:nth-child(3)');
  await page.click(inputSearch);
  await page.waitForSelector('div[data-epo="epo-dropdown-option-content"]');
};
