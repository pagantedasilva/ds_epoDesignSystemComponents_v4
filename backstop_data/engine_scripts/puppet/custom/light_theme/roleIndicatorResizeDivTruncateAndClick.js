module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  await page.waitForSelector('div.resizable-x.border');
  await page.evaluate(function () {
    let box = document.querySelector('div.resizable-x.border');
    let width = box.offsetWidth;
    if (width < '600 px') {
      box.style.width = width * 0.75 + 'px';
    } else {
      box.style.width = width / 2.5 + 'px';
    }
  });
  await page.click('div.bg-body > button');
};
