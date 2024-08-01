module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  const hoverSelector = 'tr:nth-child(2)';
  await page.waitForSelector('tr:nth-child(2) > td:nth-child(3)');

  await page.evaluate(() => {
    const scrollable_section = 'tr:nth-child(2) > td:nth-child(3)';
    document.querySelector(scrollable_section).scrollIntoView();
  });

  await page.waitForSelector(hoverSelector);
  await page.hover(hoverSelector);
  await page.waitForTimeout(3000);
};
