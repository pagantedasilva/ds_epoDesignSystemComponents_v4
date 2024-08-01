module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  const hoverSelector =
    'div.p-datatable-scrollable-view.p-datatable-frozen-view > div.p-datatable-scrollable-body > table > tbody > tr:nth-child(1)';
  await page.waitForSelector(hoverSelector);
  await page.hover(hoverSelector);
  await page.waitForTimeout(3000);
};
