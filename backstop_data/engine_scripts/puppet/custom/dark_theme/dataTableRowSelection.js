module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  const allowToggle = 'label';
  await page.waitForSelector(allowToggle);
  await page.click(allowToggle);
  await page.waitForTimeout(1000);
  // const tableRow2 = 'body div:nth-child(5) div:first-child div div div:nth-child(2) div div:first-child table tbody tr:nth-child(2) td:nth-child(2)';
  const tableRow2 = 'table > tbody > tr:nth-child(2)';
  await page.waitForSelector(tableRow2);
  // await page.focus(tableRow2);
  await page.hover(tableRow2);
  await page.waitForTimeout(3000);
};
