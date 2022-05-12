module.exports = async page => {
	const clickSelector = '[data-testid=WbSunnyIcon]';
	const hoverSelector = '#bui9__anchor';

	await page.waitForSelector(clickSelector);
	await page.click(clickSelector);
	// const navigationPromise = page.waitForNavigation();
	// await navigationPromise;
	await page.waitForSelector(hoverSelector);
	await page.hover(hoverSelector);
	await page.waitForTimeout(1000);
};
