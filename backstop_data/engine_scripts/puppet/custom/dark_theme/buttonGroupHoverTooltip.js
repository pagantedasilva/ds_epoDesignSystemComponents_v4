module.exports = async page => {
	const clickSelector = '.icon-wb_sunny';
	const hoverSelector = '.icon-collections_bookmark';

	await page.waitFor(clickSelector);
	await page.click(clickSelector);
	// const navigationPromise = page.waitForNavigation();
	// await navigationPromise;
	await page.waitFor(hoverSelector);
	await page.hover(hoverSelector);
	await page.waitFor(1000);
};
