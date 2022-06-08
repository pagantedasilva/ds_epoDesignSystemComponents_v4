module.exports = async page => {
	const clickSelector = '[data-testid=WbSunnyIcon]';
	const hoverSelector = '#bui1__anchor';

	await page.waitForSelector(clickSelector);
	await page.click(clickSelector);
	// const navigationPromise = page.waitForNavigation();
	// await navigationPromise;
	await page.waitForSelector(hoverSelector);
	await page.waitForTimeout(5000);
	await page.hover(hoverSelector);
	await page.hover(hoverSelector);
	await page.waitForTimeout(5000);
};
