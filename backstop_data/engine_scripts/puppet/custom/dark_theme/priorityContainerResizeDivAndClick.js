module.exports = async page => {
	// execute frame setup
	await require('./frameSetup')(page);

	// New Storybook
	// changing to dark theme
	let pBody = await page.waitForSelector('body');
	await pBody.evaluate(el => el.classList.add('dark'));

	await page.waitForSelector('div.resizable');
	await page.evaluate(function() {
		let box = document.querySelector('div.resizable');
		let width = box.offsetWidth;
		box.style.width = width / 2 + 'px';
	});

	await page.waitForSelector('div[data-testid="epo-dropdownpanel"]');
	await page.click('div[data-testid="epo-dropdownpanel"]');
	await page.waitForSelector('div[data-baseweb="popover"]');
};
