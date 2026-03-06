import { CssClassDefinition } from '../utility_db/types';
import { TYPE_MAP } from './typeMap';

/**
 * Status version registry
 * Extensible collection: add a group name or individual label with a version tag
 * Groups are matched by `cls.group`, labels by `cls.label` (label has higher prio)
 */
const V47 = 'from v4.7';

// version tag applied to every class in a group
const versionByGroup: Record<string, string> = {
  a11y: V47,
  zindex: V47,
  interaction: V47,
};

// version tag applied to individual class labels (overrides group if both match)
const versionByLabel: Record<string, string> = {
  'elevation-none': V47,
};

// add shadow elevation-{1..5} classes and their directional variants
for (let i = 1; i <= 5; i++) {
  versionByLabel[`elevation-${i}`] = V47;
  for (const dir of ['bottom', 'top', 'right', 'left']) {
    versionByLabel[`elevation-${i}-${dir}`] = V47;
  }
}

// Resolve the status string for a class
export function resolveStatus(cls: CssClassDefinition, type: string): string {
  const legacyMessage = TYPE_MAP.deprecated.message;
  if (type === legacyMessage) return 'deprecated';

  const version = versionByLabel[cls.label] ?? versionByGroup[cls.group];
  return version ? `active (${version})` : 'active (from v3)';
}
