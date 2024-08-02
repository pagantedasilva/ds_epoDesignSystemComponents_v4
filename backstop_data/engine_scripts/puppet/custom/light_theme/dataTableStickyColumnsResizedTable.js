module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  await page.waitForSelector('div.resizable.border');
  await page.evaluate(function () {
    let box = document.querySelector('div.resizable.border');
    let width = box.offsetWidth;
    let height = box.offsetHeight;
    box.style.width = width / 2 + 'px';
    box.style.height = height / 2 + 'px';
  });
};
