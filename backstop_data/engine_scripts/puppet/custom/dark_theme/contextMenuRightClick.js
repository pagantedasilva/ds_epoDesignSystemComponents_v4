module.exports = async page => {
	const clickSelector = '[data-testid=WbSunnyIcon]';
	const rightClickSelector = '.react-contextmenu-wrapper';
	const menu = "nav[role='menu']";

	await page.waitForSelector(clickSelector);
	await page.click(clickSelector);
	// const navigationPromise = page.waitForNavigation();
	// await navigationPromise;
	await page.waitFor(rightClickSelector);
	await page.click(rightClickSelector, { button: 'right' });
	await page.waitFor(menu);
};
