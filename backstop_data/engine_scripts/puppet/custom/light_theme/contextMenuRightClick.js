module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  const rightClickSelector = '.react-contextmenu-wrapper';
  const menu = "nav[role='menu']";

  // const navigationPromise = page.waitForNavigation();
  // await navigationPromise;
  await page.waitFor(rightClickSelector);
  await page.click(rightClickSelector, { button: 'right' });
  await page.waitFor(menu);
};
