module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  const hoverSelector = '#bui1__anchor';

  await page.waitForSelector(hoverSelector);
  await page.waitForTimeout(3000);
  await page.hover(hoverSelector);
  await page.waitForTimeout(3000);
};
