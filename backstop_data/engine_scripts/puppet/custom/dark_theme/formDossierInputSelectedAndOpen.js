module.exports = async page => {
	const themeClickSelector = '[data-testid=WbSunnyIcon]';

	await page.waitForSelector(themeClickSelector);
	await page.click(themeClickSelector);

	await page.waitForSelector('div[data-epo="epo-dossier-input"]');
	await page.click('div[data-epo="epo-dossier-input"] > div span i');
	await page.waitFor(3000);
	await page.click('ul[role="listbox"] li:nth-child(2)');
	await page.waitFor(3000);
	await page.click('div[data-epo="epo-dossier-input"] > div span > i.icon-keyboard_arrow_down');
	await page.waitFor(3000);
};
