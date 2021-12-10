module.exports = async page => {
	const rightClickSelector = '.react-contextmenu-wrapper';

	await page.waitFor(rightClickSelector);
	await page.click(rightClickSelector, { button: 'right' });
	// const navigationPromise = page.waitForNavigation();
	// await navigationPromise;
};
