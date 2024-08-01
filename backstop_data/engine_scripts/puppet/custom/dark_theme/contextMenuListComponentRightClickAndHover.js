const { Console } = require('console');

module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  // New Storybook
  // changing to dark theme
  let pBody = await page.waitForSelector('body');
  await pBody.evaluate((el) => el.classList.add('dark'));

  const rightClickSelector = 'div > h4';
  const menu = 'div.contextmenu__item';
  const menu_first_option = 'ul[role="listbox"] > li:first-child';

  //await page.waitForSelector(rightClickSelector);
  //await page.click(rightClickSelector, { button: 'right' });

  // Find the iframe
  const frame = await page.waitForSelector(rightClickSelector);
  // Find its coordinates
  const rect = await page.evaluate((el) => {
    const { x, y } = el.getBoundingClientRect();
    return { x, y };
  }, frame);

  // Values found manually by doing
  // `document.querySelector('.yscp_link').getBoundingClientRect()`
  // in the dev console. Add 5 to them, because it's the top left corner
  //const offset = { x: 213 + 5, y: 11 + 5 };
  //console.log(offset);

  // Click
  await page.mouse.click(rect.x, rect.y, { button: 'right' });
  await page.waitForSelector(menu);
  await page.hover(menu_first_option);
};
