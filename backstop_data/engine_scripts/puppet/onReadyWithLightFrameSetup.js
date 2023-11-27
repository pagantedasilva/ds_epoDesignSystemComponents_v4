module.exports = async (page, scenario, vp) => {
	console.log('SCENARIO > ' + scenario.label);

	// add more ready handlers here...
	try {
		// hide version label
		let versionDiv = await page.waitForSelector('div[style*="font-size: 14px"]');
		await versionDiv.evaluate(el => (el.style.display = 'none'));
		// hide theme button
		let themeButton = await page.waitForSelector('div[class*="light"]');
		await themeButton.evaluate(el => (el.style.display = 'none'));
		// hide open in new tab button
		let openInNewTabButton = await page.waitForSelector('a[aria-label*="Open in new tab"]');
		await openInNewTabButton.evaluate(el => (el.style.display = 'none'));
		// remove right margin
		let storyBody = await page.waitForSelector('div.bg-body');
		await storyBody.evaluate(el => {
			el.style.border = '0px';
			el.style.borderRight = 'none';
			el.style.margin = '0px';
			el.style.marginRight = '0px';
		});
	} catch (error) {
		console.log('I do what I was set to do but still show an error message');
	}

	// execute test actions
	await require('./clickAndHoverHelper')(page, scenario);
};
