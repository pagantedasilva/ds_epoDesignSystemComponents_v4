module.exports = async (page, scenario, vp) => {
	console.log('SCENARIO > ' + scenario.label);

	// dark mode
	// wait for theme button
	let themeButton = await page.waitForSelector('div[class*="light"]');
	await themeButton.evaluate(el => (el.style.zIndex = '999999999'));
	// click theme button to update to dark mode
	const sunnyIcon = '[data-testid=WbSunnyIcon]';
	await page.waitForSelector(sunnyIcon);
	await page.click(sunnyIcon);
	// wait for theme to be updated to dark mode
	await page.waitForSelector('div[class="dark"]');
	// hide version label
	let versionDiv = await page.waitForSelector('div[style*="font-size: 14px"]');
	await versionDiv.evaluate(el => (el.style.display = 'none'));
	// hide theme button
	await themeButton.evaluate(el => (el.style.display = 'none'));
	// hide open in new tab button
	let openInNewTabButton = await page.waitForSelector('a[aria-label*="Open in new tab"]');
	await openInNewTabButton.evaluate(el => (el.style.display = 'none'));

	// execute test actions
	await require('./clickAndHoverHelper')(page, scenario);
};
