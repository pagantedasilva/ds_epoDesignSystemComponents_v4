module.exports = async page => {
	const themeClickSelector = '[data-testid=WbSunnyIcon]';

	await page.waitForSelector(themeClickSelector);
	await page.click(themeClickSelector);

	const inputYear = 'th:nth-child(3) > input';

	await page.waitForSelector(inputYear);
	//await page.click(inputYear);
	//await page.$eval(inputYear, el => (el.value = '2003'));

	await page.click(inputYear);
	await page.keyboard.type('Colorless');

	await page.waitFor(5000);
};
