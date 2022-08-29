module.exports = async page => {
	// execute frame setup
	await require('./frameSetup')(page);

	await page.waitForSelector('div[data-epo="epo-dossier-input"]');
	await page.click('div[data-epo="epo-dossier-input"] > div span i');
	await page.waitFor(3000);
	await page.click('ul[role="listbox"] li:nth-child(2)');
	await page.waitFor(3000);
	await page.click('div[data-epo="epo-dossier-input"] > div span > i.icon-keyboard_arrow_down');
	await page.waitFor(3000);
};
