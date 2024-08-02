module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  const inputYear = 'th:nth-child(3) > input';

  await page.waitForSelector('div[aria-label="button-group"]');
  await page.click('div[aria-label="button-group"] > div');
  await page.waitForTimeout(3000);
  await page.waitForSelector('div[aria-label="button-group"] > div span ul li:nth-child(3)');
  await page.hover('div[aria-label="button-group"] > div span ul li:nth-child(3)');
  await page.waitForTimeout(3000);
};
