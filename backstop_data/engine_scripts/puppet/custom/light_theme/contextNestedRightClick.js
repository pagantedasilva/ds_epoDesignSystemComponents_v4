module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  const rightClickSelector = '.react-contextmenu-wrapper'; // selector [str] | ms [int]
  const clickSelector = 'div#root div:nth-child(1) > nav > nav'; // selector [str] | ms [int]

  await page.waitFor(rightClickSelector);
  await page.click(rightClickSelector, { button: 'right' });
  // const navigationPromise = page.waitForNavigation();
  // await navigationPromise;
  await page.waitForSelector(clickSelector);
  await page.click(clickSelector);
  // await page.waitFor(5000);
};
