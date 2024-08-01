module.exports = async (page, scenario) => {
  const rightClickSelector = scenario.rightClickSelectors || scenario.rightClickSelector; // selector [str] | ms [int]

  if (rightClickSelector) {
    for (const clickSelectorIndex of [].concat(rightClickSelector)) {
      await page.waitFor(clickSelectorIndex);
      await page.click(clickSelectorIndex, { button: 'right' });
      // await page.waitFor(3000);
    }
  }
};
