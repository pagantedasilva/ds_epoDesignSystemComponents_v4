export interface CssRule {
  label: string;
  definition: string;
  group: string;
}

/**
 * Format a single CSS property declaration.
 *   "vertical-align:baseline!important"
 *   -> "vertical-align: baseline !important;"
 */
export function formatProperty(raw: string): string {
  raw = raw.trim();
  if (!raw) return '';

  const colonIdx = raw.indexOf(':');
  if (colonIdx === -1) return raw + ';';

  const prop = raw.substring(0, colonIdx).trim();
  let value = raw.substring(colonIdx + 1).trim();

  // normalise !important
  value = value.replaceAll(/\s*!important/g, ' !important');

  return `${prop}: ${value};`;
}

/**
 * Pretty-print a simple (non-nested) CSS rule.
 *   selector  +  body  ->  multi-line string
 */
export function formatRule(selector: string, body: string): string {
  // space after commas in grouped selectors:  .a,.b  →  .a, .b
  const sel = selector.replaceAll(/,\s*/g, ', ');

  const props = body
    .split(';')
    .map((p) => p.trim())
    .filter(Boolean);

  const lines = props.map((p) => '    ' + formatProperty(p));
  return `${sel} {\n${lines.join('\n')}\n}`;
}

/**
 * Extract the first CSS class name from a selector string.
 * Returns null when the selector contains no class (e.g. `*`, `[attr]`).
 */
export function extractClassLabel(selector: string): string | null {
  const m = new RegExp(/\.([\w-]+)/).exec(selector);
  return m ? m[1] : null;
}

// For parser

export function skipWhitespace(css: string, pos: number): number {
  while (pos < css.length && /\s/.test(css[pos])) pos++;
  return pos;
}

export function readSelector(css: string, pos: number): [string, number] | null {
  const start = pos;
  while (pos < css.length && css[pos] !== '{') pos++;
  if (pos >= css.length) return null;
  return [css.slice(start, pos).trim(), pos];
}

export function readBlock(css: string, openBrace: number): [string, number] {
  let depth = 0;
  let pos = openBrace;
  do {
    if (css[pos] === '{') depth++;
    if (css[pos] === '}') depth--;
    pos++;
  } while (pos < css.length && depth > 0);
  return [css.slice(openBrace + 1, pos - 1), pos];
}

// Wrap each inner rule's definition inside an @-rule block
export function wrapInAtRule(atSelector: string, innerRules: CssRule[]): CssRule[] {
  return innerRules.map((rule) => {
    const indented = rule.definition
      .split('\n')
      .map((line) => '    ' + line)
      .join('\n');
    return {
      label: rule.label,
      definition: `${atSelector} {\n${indented}\n}`,
      group: rule.group,
    };
  });
}

//  For code-gen

// Escape a value for a JS single-quoted string literal
export function esc(str: string): string {
  return str
    .replaceAll('\\', '\\\\')
    .replaceAll("'", String.raw`\'`)
    .replaceAll('\n', String.raw`\n`);
}

/**
 * Convert a group name to a camelCase variable name + "Classes" suffix
 *   "align" -> "alignClasses"
 *   "some-thing" -> "someThingClasses" (just in case)
 */
export function toVarName(group: string): string {
  const camel = group.replaceAll(/-([a-z])/g, (_, c) => c.toUpperCase());
  return camel + 'Classes';
}
