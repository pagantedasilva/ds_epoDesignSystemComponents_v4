module.exports = async page => {
	const themeClickSelector = '[data-testid=WbSunnyIcon]';
	const hoverSelector = 'tbody > tr:nth-child(2)';
	await page.waitForSelector(themeClickSelector);
	await page.click(themeClickSelector);
	await page.waitForSelector(hoverSelector);
	await page.hover(hoverSelector);
	await page.waitForTimeout(3000);
};
