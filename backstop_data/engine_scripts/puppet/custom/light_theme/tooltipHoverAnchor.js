module.exports = async page => {
	// execute frame setup
	await require('./frameSetup')(page);

	const clickSelector = '[data-testid=WbSunnyIcon]';
	const hoverSelector = '#bui1__anchor';

	await page.waitForSelector(clickSelector);

	await page.waitForSelector(hoverSelector);
	await page.waitForTimeout(5000);
	await page.hover(hoverSelector);
	await page.hover(hoverSelector);
	await page.waitForTimeout(5000);
};
