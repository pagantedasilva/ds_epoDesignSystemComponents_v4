module.exports = async page => {
	const clickSelector = '.icon-wb_sunny';
	const rightClickSelector = '.react-contextmenu-wrapper';
	const menu = "nav[role='menu']";

	await page.waitFor(clickSelector);
	await page.click(clickSelector);
	// const navigationPromise = page.waitForNavigation();
	// await navigationPromise;
	await page.waitFor(rightClickSelector);
	await page.click(rightClickSelector, { button: 'right' });
	await page.waitFor(menu);
};
