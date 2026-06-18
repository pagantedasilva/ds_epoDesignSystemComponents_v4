#!/usr/bin/env node
const { parseArgs } = require('node:util');
const backstop = require('backstopjs');
const { COMPONENT_LIST, THEME_LIST, SCOPE_LIST } = require('../../constants');
const generateBackstopConfig = require('./configGenerator');
const { validateComponents, validateTheme, validateScope } = require('../helpers/validators');
const { errors, success, logs, warnings } = require('../helpers/messages');

/**
 * CLI arguments persing
 * @returns {object} object with argiments
 */
function parseCliArgs() {
  const response = parseArgs({
    options: {
      filter: { type: 'string' },
      components: { type: 'string' },
      theme: { type: 'string' },
      scope: { type: 'string', default: 'neutral' },
      action: { type: 'string' },
      t: { type: 'boolean', default: true },
      r: { type: 'boolean', default: false },
      a: { type: 'boolean', default: false },
    },
  });

  const { values: cliArgs } = response;
  const { components, theme, scope, filter, action: actionArg, t, r, a } = cliArgs || {};

  // define action with flag priority
  let action = actionArg;
  if (t) action = 'test';
  if (r) action = 'reference';
  if (a) action = 'approve';

  return { components, theme, scope, filter, action };
}

/**
 * Args validation and normalazing
 * @param {object} args - CLI arguments.
 * @returns {object} normalized args (to lowercased).
 */
function getNormalizedArgs(args) {
  const normalizedSelectedComponents = args.components
    ? args.components.split(',').map((c) => c.trim().toLowerCase())
    : COMPONENT_LIST[args.scope || 'neutral']?.map((c) => c.trim().toLowerCase());
  const normalizedScope = (args.scope || 'neutral').toLowerCase();
  validateComponents(normalizedSelectedComponents, COMPONENT_LIST[normalizedScope]);
  validateScope(normalizedScope, SCOPE_LIST);
  let normalizedTheme = null;
  if (normalizedScope === 'corporate') {
    normalizedTheme = 'light'; // corporate theme is always light for now
  } else if (args.theme) {
    normalizedTheme = args.theme.toLowerCase();
  }
  if (normalizedScope !== 'corporate') {
    validateTheme(args.theme, THEME_LIST);
  }

  return {
    normalizedSelectedComponents,
    normalizedTheme,
    normalizedScope,
    filter: args.filter,
    action: args.action,
  };
}

/**
 * BS actions mapping
 */
const actionsMap = {
  test: async (config, filter, testedComponents, testedTheme, testedScope) => {
    console.log(logs.RUNNING_TESTS(testedComponents, testedTheme, testedScope));
    await backstop('test', { config, filter });
    console.log(success.TESTS_COMPLETED);
  },
  reference: async (config, filter, testedComponents, testedTheme, testedScope) => {
    const isPartialRun = testedComponents !== 'all' || testedTheme !== 'all themes';
    console.log(logs.GENERATING_REFERENCE(testedComponents, testedTheme, testedScope));
    await backstop('reference', { config, filter, i: isPartialRun });
    console.log(success.REFERENCE_GENERATED);
  },
  approve: async (config, filter, testedComponents, testedTheme, testedScope) => {
    console.log(logs.RUNNING_APPROVE(testedComponents, testedTheme, testedScope));
    try {
      await backstop('test', { config, filter });
    } catch {
      console.warn(warnings.TESTS_FAILED_PROCEED_APPROVE);
    } finally {
      console.log(logs.APPROVING_FAILED_TESTS);
      await backstop('approve', { config, filter });
    }
    console.log(success.APPROVE_COMPLETED);
  },
};

/**
 * Main function for launching BS tests.
 */
async function runBackstop() {
  try {
    const cliArgs = parseCliArgs();
    const { normalizedSelectedComponents, normalizedTheme, normalizedScope, filter, action } =
      getNormalizedArgs(cliArgs);

    if (!actionsMap[action]) {
      console.error(errors.UNKNOWN_ACTION(action));
      process.exit(1);
    }

    const config = generateBackstopConfig({
      components: normalizedSelectedComponents,
      theme: normalizedTheme,
      scope: normalizedScope,
    });

    const testedComponents =
      normalizedSelectedComponents.length === COMPONENT_LIST[normalizedScope]?.length
        ? 'all'
        : normalizedSelectedComponents.join(', ');
    const testedTheme = normalizedTheme || 'all themes';

    await actionsMap[action](config, filter, testedComponents, testedTheme, normalizedScope);
  } catch (error) {
    console.error(errors.BACKSTOP_ERROR(error));
    process.exit(1);
  }
}

module.exports = runBackstop;
