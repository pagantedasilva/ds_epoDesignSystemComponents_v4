module.exports = async (page, scenario) => {
  console.log('SCENARIO > ' + scenario.label);
  await require('./clickAndHoverHelper')(page, scenario);
  // await require('./custom/contextNestedRightClick')(page, scenario);
  // await require('./custom/contextRightClick')(page, scenario);
  // await require('./custom/popoverWebClick')(page, scenario);
};
