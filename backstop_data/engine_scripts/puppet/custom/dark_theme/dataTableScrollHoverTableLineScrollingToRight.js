module.exports = async page => {
	const themeClickSelector = '[data-testid=WbSunnyIcon]';
	const hoverSelector = 'tr:nth-child(2)';

	await page.waitForSelector(themeClickSelector);
	await page.click(themeClickSelector);
	await page.waitForSelector('tr:nth-child(2) > td:nth-child(3)');

	await page.evaluate(() => {
		const scrollable_section = 'tr:nth-child(2) > td:nth-child(3)';
		document.querySelector(scrollable_section).scrollIntoView();
	});

	await page.waitForSelector(hoverSelector);
	await page.hover(hoverSelector);
	await page.waitForTimeout(3000);
};
