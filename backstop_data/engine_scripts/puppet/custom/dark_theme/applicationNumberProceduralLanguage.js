module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  const hoverSelector = '#bui6__anchor';

  // const navigationPromise = page.waitForNavigation();
  // await navigationPromise;
  await page.waitForSelector(hoverSelector);
  await page.hover(hoverSelector);
  await page.waitForTimeout(1000);
};
