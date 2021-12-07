module.exports = async page => {
	const clickSelector = '#root button:first-child';
	const hoverSelector = 'div#bui-1 button';

	await page.waitFor(clickSelector);
	await page.click(clickSelector);
	// const navigationPromise = page.waitForNavigation();
	// await navigationPromise;
	await page.waitFor(hoverSelector);
	await page.hover(hoverSelector);
};
