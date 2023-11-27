module.exports = async page => {
    // execute frame setup
    await require('./frameSetup')(page);
	/* 
        // New Storybook
        // changing to dark theme
        let pBody = await page.waitForSelector('body');
        await pBody.evaluate(el => el.classList.add('dark'));
     */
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
