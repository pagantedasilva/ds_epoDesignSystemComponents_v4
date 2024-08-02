module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  // New Storybook
  // changing to dark theme
  let pBody = await page.waitForSelector('body[class*="sb-main-padded sb-show-main"]');
  await pBody.evaluate((el) => el.classList.add('dark'));

  await page.click('.icon-keyboard_arrow_down');
  await page.click('li:nth-child(2) div div label span i');
};
