const errors = {
  UNKNOWN_ACTION: (action) => `❌ Unknown action "${action}". Allowed actions: test, approve, reference`,
  COMPONENT_NOT_FOUND: (component, available) =>
    `❌ Component "${component}" is not in the COMPONENT_LIST.\nAvailable components: ${available.join(', ')}`,
  THEME_NOT_SUPPORTED: (theme, available) =>
    `❌ Theme "${theme}" is not supported.\nAvailable themes: ${available.join(' OR ')}`,
  SCOPE_NOT_SUPPORTED: (scope, available) =>
    `❌ Scope "${scope}" is not supported.\nAvailable scopes: ${available.join(' OR ')}`,
  BACKSTOP_ERROR: (error) => `❌ Error during running backstop tests: ${error}`,
};

const warnings = {
  TESTS_FAILED_PROCEED_APPROVE: 'Tests failed, but proceeding to approve...',
};

const success = {
  TESTS_COMPLETED: '✅ Tests completed successfully.',
  REFERENCE_GENERATED: '✅ Reference images generated successfully.',
  APPROVE_COMPLETED: '✅ Approve completed.',
};

const logs = {
  RUNNING_TESTS: (components, theme, scope) =>
    `Running visual tests for components [${components}], theme: ${theme}, scope: ${scope}`,
  GENERATING_REFERENCE: (components, theme, scope) =>
    `Generating reference images for components [${components}], theme: ${theme}, scope: ${scope}`,
  RUNNING_APPROVE: (components, theme, scope) =>
    `Running tests before approve for components [${components}], theme: ${theme}, scope: ${scope}`,
  APPROVING_FAILED_TESTS: 'Approving failed tests...',
};

module.exports = {
  errors,
  warnings,
  success,
  logs,
};
