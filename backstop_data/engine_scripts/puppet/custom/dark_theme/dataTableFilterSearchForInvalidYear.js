module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  const inputYear = 'th:nth-child(1) > input';

  await page.waitForSelector(inputYear);
  //await page.click(inputYear);
  //await page.$eval(inputYear, el => (el.value = '2003'));

  await page.click(inputYear);
  await page.keyboard.type('1100');

  await page.waitFor(5000);
};
