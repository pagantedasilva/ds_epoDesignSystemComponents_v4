module.exports = async page => {
	const themeClickSelector = '[data-testid=WbSunnyIcon]';

	await page.waitForSelector(themeClickSelector);
	await page.click(themeClickSelector);

	const rightClickSelector = '.react-contextmenu-wrapper';
	const menu = "nav[role='menu']";

	// const navigationPromise = page.waitForNavigation();
	// await navigationPromise;
	await page.waitFor(rightClickSelector);
	await page.click(rightClickSelector, { button: 'right' });
	await page.waitFor(menu);
};
