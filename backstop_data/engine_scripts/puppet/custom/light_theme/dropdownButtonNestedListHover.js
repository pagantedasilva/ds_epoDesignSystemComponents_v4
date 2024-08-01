module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  const clickSelector = '.icon-keyboard_arrow_down'; // selector [str] | ms [int]
  const hoverSelector = "li[id='bui3val-2'] i[title='navigate_next']"; // selector [str] | ms [int]

  await page.waitForSelector(clickSelector);
  await page.click(clickSelector);
  // const navigationPromise = page.waitForNavigation();
  // await navigationPromise;
  await page.waitFor(hoverSelector);
  await page.hover(hoverSelector);
};
