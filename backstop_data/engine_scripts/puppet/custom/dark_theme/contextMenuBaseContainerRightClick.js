module.exports = async page => {
	const rightClickSelector = 'div > h4';
	const menu = 'div.contextmenu';
	const themeClickSelector = '[data-testid=WbSunnyIcon]';

	await page.waitForSelector(themeClickSelector);
	await page.click(themeClickSelector);

	// Find the iframe
	const frame = await page.waitForSelector('div > h4');
	// Find its coordinates
	const rect = await page.evaluate(el => {
		const { x, y } = el.getBoundingClientRect();
		return { x, y };
	}, frame);

	// Click
	await page.mouse.click(rect.x, rect.y, { button: 'right' });
	await page.waitForSelector(menu);
};
