module.exports = async (page) => {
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
  } catch (error) {
    console.log('I do what I was set to do but still show an error message');
  }

  // New Storybook
  // changing to dark theme
  let pBody = await page.waitForSelector('body');
  await pBody.evaluate((el) => el.classList.add('dark'));
};
