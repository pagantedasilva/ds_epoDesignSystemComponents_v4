module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  await page.waitForSelector('button[aria-label="Global menu"]');
  await page.waitForTimeout(1000);
  await page.click('button[aria-label="Global menu"]');
  await page.click('button[aria-label="collapse"]');
};
