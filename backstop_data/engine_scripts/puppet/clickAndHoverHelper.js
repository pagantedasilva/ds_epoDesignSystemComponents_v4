const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

module.exports = async (page, scenario) => {
  const hoverSelector = scenario.hoverSelectors || scenario.hoverSelector;
  const clickSelector = scenario.clickSelectors || scenario.clickSelector;
  const keyPressSelector = scenario.keyPressSelectors || scenario.keyPressSelector;
  const scrollToSelector = scenario.scrollToSelector;
  const postInteractionWait = scenario.postInteractionWait; // selector [str] | ms [int]

  if (keyPressSelector) {
    for (const item of [keyPressSelector].flat()) {
      await page.waitForSelector(item.selector);
      await page.type(item.selector, item.keyPress);
    }
  }

  if (hoverSelector) {
    for (const selector of [hoverSelector].flat()) {
      await page.waitForSelector(selector);
      await page.hover(selector);
    }
  }

  if (clickSelector) {
    for (const selector of [clickSelector].flat()) {
      await page.waitForSelector(selector);
      await page.click(selector);
    }
  }

  if (typeof postInteractionWait === 'number') {
    await delay(postInteractionWait);
  }

  if (scrollToSelector) {
    await page.waitForSelector(scrollToSelector);
    await page.evaluate((selector) => {
      document.querySelector(selector)?.scrollIntoView();
    }, scrollToSelector);
  }
};
