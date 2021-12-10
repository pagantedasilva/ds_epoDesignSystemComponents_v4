module.exports = async page => {
	const clickSelector = '.icon-wb_sunny';
	const hoverSelector = '.icon-info';

	await page.waitFor(clickSelector);
	await page.click(clickSelector);

	await page.waitFor(hoverSelector);
	await page.hover(hoverSelector);
	// page.waitFor(3000);

	// const navigationPromise = page.waitForNavigation();
	// await navigationPromise;
};
