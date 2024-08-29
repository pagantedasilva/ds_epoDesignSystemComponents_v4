module.exports = async (page, scenario, vp) => {
  console.log('SCENARIO > ' + scenario.label);

  /* // dark mode
	// wait for theme button
	let themeButton = await page.waitForSelector('div[class*="light"]');
	await themeButton.evaluate(el => (el.style.zIndex = '999999999'));
	// click theme button to update to dark mode
	const sunnyIcon = '[data-testid=WbSunnyIcon]';
	await page.waitForSelector(sunnyIcon);
	await page.click(sunnyIcon);
	// wait for theme to be updated to dark mode
	await page.waitForSelector('div[class="dark"]');
 */
  // Array of scenarios that have issues with hiding elements
  const componentsToExclude = ['Contextmenu', 'DataTable', 'Dropdownbutton', 'Prioritycontainer', 'Splitbutton'];

  // if the scenario label does not include a componentToExclude, it will hide elements
  if (!componentsToExclude.includes(scenario.label.split(' ')[0])) {
    try {
      // hide version label
      let versionDiv = await page.waitForSelector('div[style*="font-size: 14px"]');
      await versionDiv.evaluate((el) => (el.style.display = 'none'));
      // hide theme button
      let themeButton = await page.waitForSelector('div[class*="light"]');
      await themeButton.evaluate((el) => (el.style.display = 'none'));
      // hide open in new tab button
      let openInNewTabButton = await page.waitForSelector('a[aria-label*="Open in new tab"]');
      await openInNewTabButton.evaluate((el) => (el.style.display = 'none'));
      // remove right margin
      let storyBody = await page.waitForSelector('div.bg-body');
      await storyBody.evaluate((el) => (el.style.border = '0px'));
      await storyBody.evaluate((el) => (el.style.marginRight = '0px'));
      await storyBody.evaluate((el) => (el.style.width = '100%'));
      storyBody.style.width = '100%';
    } catch (error) {
      console.log('I do what I was set to do but still show an error message');
    }
  }

  // New Storybook
  // changing to dark theme
  let pBody = await page.waitForSelector('body');
  await pBody.evaluate((el) => el.classList.add('dark'));

  // execute test actions
  await require('./clickAndHoverHelper')(page, scenario);
};
