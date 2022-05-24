module.exports = async page => {
	const themeClickSelector = '[data-testid=WbSunnyIcon]';
	const hoverSelector = 'table > tbody > tr:nth-child(3)';
	await page.waitForSelector(themeClickSelector);
	await page.click(themeClickSelector);
	await page.waitForSelector(hoverSelector);
	await page.hover(hoverSelector);
	await page.waitForTimeout(3000);
};
