module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  const hoverSelector = 'tbody > tr:nth-child(2)';
  await page.waitForSelector(hoverSelector);
  await page.hover(hoverSelector);
  await page.waitForTimeout(3000);
};
