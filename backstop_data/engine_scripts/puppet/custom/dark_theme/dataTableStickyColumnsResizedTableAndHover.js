module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  // New Storybook
  // changing to dark theme
  let pBody = await page.waitForSelector('body');
  await pBody.evaluate((el) => el.classList.add('dark'));

  const hoverSelector = 'table > tbody > tr:nth-child(1)';
  await page.waitForSelector(hoverSelector);
  await page.hover(hoverSelector);
  await page.waitForTimeout(3000);
};
