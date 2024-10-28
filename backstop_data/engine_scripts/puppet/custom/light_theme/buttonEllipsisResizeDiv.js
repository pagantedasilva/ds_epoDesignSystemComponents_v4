module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  await page.waitForSelector('div.resizable');
  await page.evaluate(function () {
    let box = document.querySelector('div.resizable');
    let width = box.offsetWidth;
    box.style.width = '81px';
  });
};
