module.exports = async (page, scenario, vp) => {
  console.log('SCENARIO > ' + scenario.label);

  // add more ready handlers here...

  // Array of scenarios that have issues with hiding elements
  const componentsToExclude = [
    'Button',
    'Contextmenu',
    'DataTable',
    'Dropdownbutton',
    'Prioritycontainer',
    'Splitbutton',
  ];

  // if the scenario label does not include a componentToExclude, it will hide elements
  if (!componentsToExclude.includes(scenario.label.split(' ')[0])) {
    try {
      // hide version label
      let versionDiv = await page.waitForSelector('div[style*="font-size: 14px"]', { timeout: 10000 });
      await versionDiv.evaluate((el) => (el.style.display = 'none'));
      // hide theme button
      let themeButton = await page.waitForSelector('div[class*="light"]', { timeout: 10000 });
      await themeButton.evaluate((el) => (el.style.display = 'none'));
      /*
			// hide open in new tab button
			let openInNewTabButton = await page.waitForSelector('a[aria-label*="Open in new tab"]', { timeout: 2000 });
			await openInNewTabButton.evaluate(el => (el.style.display = 'none'));
			*/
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

  // execute test actions
  await require('./clickAndHoverHelper')(page, scenario);
};
