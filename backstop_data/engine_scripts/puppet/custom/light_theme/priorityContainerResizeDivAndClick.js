module.exports = async page => {
    // execute frame setup
    await require('./frameSetup')(page);

    await page.waitForSelector('div.resizable');
    await page.evaluate(function () {
        let box = document.querySelector('div.resizable');
        let width = box.offsetWidth;
        if (width < '600 px') {
            box.style.width = width * 0.75 + 'px';
        } else {
            box.style.width = width / 2 + 'px';
        }
    });
    await page.click('div[data-testid="epo-dropdownpanel"] > button');
    await page.waitForSelector('div[data-baseweb="popover"]');
};
