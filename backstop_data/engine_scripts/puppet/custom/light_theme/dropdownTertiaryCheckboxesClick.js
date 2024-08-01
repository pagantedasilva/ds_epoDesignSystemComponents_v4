module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  await page.click('.icon-keyboard_arrow_down');
  await page.click('li:nth-child(2) div div label span i');
};
