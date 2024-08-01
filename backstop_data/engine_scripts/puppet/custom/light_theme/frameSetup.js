module.exports = async (page) => {
  // light mode

  try {
    // hide version label
    let versionDiv = await page.waitForSelector('div[style*="font-size: 14px"]', { timeout: 10000 });
    await versionDiv.evaluate((el) => (el.style.display = 'none'));
    // hide theme button
    let themeButton = await page.waitForSelector('div[class*="light"]', { timeout: 10000 });
    await themeButton.evaluate((el) => (el.style.display = 'none'));
    // remove right margin
    let storyBody = await page.waitForSelector('div.bg-body');
    await storyBody.evaluate((el) => (el.style.border = '0px'));
    await storyBody.evaluate((el) => (el.style.marginRight = '0px'));
    await storyBody.evaluate((el) => (el.style.width = '100%'));
    storyBody.style.width = '100%';
  } catch (error) {
    console.log('I do what I was set to do but still show an error message');
  }
};
