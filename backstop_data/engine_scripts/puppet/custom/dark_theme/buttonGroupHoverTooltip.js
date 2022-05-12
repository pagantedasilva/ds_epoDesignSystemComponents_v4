module.exports = async page => {
	const clickSelector = '[data-testid=WbSunnyIcon]';
	const hoverSelector = '.icon-collections_bookmark';

	await page.waitForSelector(clickSelector);
	await page.click(clickSelector);
	// const navigationPromise = page.waitForNavigation();
	// await navigationPromise;
	await page.waitFor(hoverSelector);
	await page.hover(hoverSelector);
	await page.waitForTimeout(1000);
};
