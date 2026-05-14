/**
 * External function for package rollup builds with preserveModules
 * - Entry modules (!parentId) are never external (not a submodule)
 * - Anything resolving into node_modules is always external (e.g. 'react', 'tslib', 'baseui/button')
 * - Relative imports (./ or ../) are internal (local source files)
 * - covers all cases for external dependencies (incl. peerDepsExternal plugin)
 */
export function isExternal(id, parentId) {
  if (!parentId) return false;
  if (id.includes('node_modules')) return true;
  if (/^[./]/.test(id)) return false;
  return true;
}
