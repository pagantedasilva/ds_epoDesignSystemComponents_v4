// Size status mapping
export const TYPE_MAP = {
  default: {
    list: null,
    message: 'General',
  },
  standard: {
    list: ['-xxxs', '-xxs', '-xs', '-xs2', '-s', '-s2', '-m', '-l', '-xl', 'epods'],
    message: 'DS standard',
  },
  custom: {
    list: ['-s3', '-m1', '-m2', '-m3', '-xxl'],
    message: 'Custom spacing',
  },
  deprecated: {
    list: ['-s3', '-xl2', '-xxl', '-xxxl', '-xxxxl'],
    message: 'Legacy standard',
  },
} as const;

/** all known size / theme tokens in a single Set for fast lookup. */
export const typeSet: ReadonlySet<string> = new Set([
  ...(TYPE_MAP.standard.list as readonly string[]),
  ...(TYPE_MAP.custom.list as readonly string[]),
  ...(TYPE_MAP.deprecated.list as readonly string[]),
]);

/** reverse index: token -> status message. */
export const typeToMessageMap = new Map<string, string>();

for (const value of [TYPE_MAP.standard, TYPE_MAP.custom, TYPE_MAP.deprecated]) {
  for (const size of value.list) {
    typeToMessageMap.set(size, value.message);
  }
}
