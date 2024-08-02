module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  // New Storybook
  // changing to dark theme
  let pBody = await page.waitForSelector('body');
  await pBody.evaluate((el) => el.classList.add('dark'));

  const hoverSelector = '#root div div button#bui1__anchor';
  await page.waitForSelector(hoverSelector);
  await page.hover(hoverSelector);
  await page.waitForTimeout(2000);
};
