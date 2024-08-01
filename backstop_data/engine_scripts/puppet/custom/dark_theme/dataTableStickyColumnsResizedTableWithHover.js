module.exports = async (page) => {
  // execute frame setup
  await require('./frameSetup')(page);

  // New Storybook
  // changing to dark theme
  let pBody = await page.waitForSelector('body');
  await pBody.evaluate((el) => el.classList.add('dark'));

  await page.waitForSelector('div.resizable.border');
  await page.evaluate(function () {
    let box = document.querySelector('div.resizable.border');
    let width = box.offsetWidth;
    let height = box.offsetHeight;
    box.style.width = width / 2 + 'px';
    box.style.height = height / 2 + 'px';
  });
  await page.hover(
    'div.p-datatable-scrollable-view.p-datatable-frozen-view > div.p-datatable-scrollable-body > table > tbody > tr:nth-child(1)'
  );
};
