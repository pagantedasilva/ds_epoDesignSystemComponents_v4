module.exports = async page => {
	// light mode
	// hide version label
	let versionDiv = await page.waitForSelector('div[style*="font-size: 14px"]');
	await versionDiv.evaluate(el => (el.style.display = 'none'));
	// hide theme button
	let themeButton = await page.waitForSelector('div[class*="light"]');
	await themeButton.evaluate(el => (el.style.display = 'none'));
	// hide open in new tab button
	let openInNewTabButton = await page.waitForSelector('a[aria-label*="Open in new tab"]');
	await openInNewTabButton.evaluate(el => (el.style.display = 'none'));
};
