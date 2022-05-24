module.exports = async page => {
	const themeClickSelector = '[data-testid=WbSunnyIcon]';
	const hoverSelector = 'div.p-datatable-scrollable-view.p-datatable-frozen-view > div.p-datatable-scrollable-body > table > tbody > tr:nth-child(1)';
	await page.waitForSelector(themeClickSelector);
	await page.click(themeClickSelector);
	await page.waitForSelector(hoverSelector);
	await page.hover(hoverSelector);
	await page.waitForTimeout(3000);
};
