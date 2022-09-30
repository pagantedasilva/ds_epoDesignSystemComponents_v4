module.exports = async page => {
	// execute frame setup
	await require('./frameSetup')(page);

	const hoverSelector = '.icon-collections_bookmark';
	// const navigationPromise = page.waitForNavigation();
	// await navigationPromise;
	await page.waitFor(hoverSelector);
	await page.hover(hoverSelector);
	await page.waitForTimeout(1000);
};
