module.exports = async page => {
	const sunnyIcon = '[data-testid=WbSunnyIcon]';
	let sunnyButton = await page.waitForSelector('div > div.position-absolute.light');
	await sunnyButton.evaluate(el => (el.style.zIndex = '999999999'));
	await page.waitForTimeout(1000);
	await page.click(sunnyIcon);
	await sunnyButton.evaluate(el => (el.style.zIndex = '9'));
	await page.waitForTimeout(1000);

	await page.click('button[aria-label="Global menu"]');

	await page.click('button[aria-label="collapse"]');
};
