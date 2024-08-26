module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  const clickSelector = '#root button:first-child';
  const hoverSelector = 'div#bui-1 button';

  await page.waitForSelector(clickSelector);
  await page.click(clickSelector);
  // const navigationPromise = page.waitForNavigation();
  // await navigationPromise;
  await page.waitFor(hoverSelector);
  await page.hover(hoverSelector);
};
