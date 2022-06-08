module.exports = async page => {
	const clickSelector = '[data-testid=WbSunnyIcon]';
	const hoverSelector = '#bui1__anchor';

	await page.waitForSelector(clickSelector);
	
	await page.waitFor(hoverSelector);
	await page.hover(hoverSelector);
	await page.waitForTimeout(1000);
};
