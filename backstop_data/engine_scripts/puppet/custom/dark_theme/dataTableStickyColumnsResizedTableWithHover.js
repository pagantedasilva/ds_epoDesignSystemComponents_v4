module.exports = async page => {
	const themeClickSelector = '[data-testid=WbSunnyIcon]';

	await page.waitForSelector(themeClickSelector);
	await page.click(themeClickSelector);

	await page.waitForSelector('div.resizable.border');
	await page.evaluate(function() {
		let box = document.querySelector('div.resizable.border');
		let width = box.offsetWidth;
		let height = box.offsetHeight;
		box.style.width = width / 2 + 'px';
		box.style.height = height / 2 + 'px';
	});
	await page.hover(
		'div.p-datatable-scrollable-view.p-datatable-frozen-view > div.p-datatable-scrollable-body > table > tbody > tr:nth-child(1)',
	);
};
