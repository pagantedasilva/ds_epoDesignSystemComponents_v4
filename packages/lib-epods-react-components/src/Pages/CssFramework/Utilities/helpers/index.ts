import { CssClassDefinition } from '../utility_db/types';
import { resolveStatus } from './statusMap';
import { TYPE_MAP, typeSet, typeToMessageMap } from './typeMap';

// adds `type` and `status` fields to every CSS class definition and sorts alphabetically by `label`
export function addStatusToClasses(classes: CssClassDefinition[]): CssClassDefinition[] {
  return classes
    .map((cls) => {
      const token = pickStrictestToken(cls);
      const type = token ? (typeToMessageMap.get(token) ?? TYPE_MAP.default.message) : TYPE_MAP.default.message;
      const status = resolveStatus(cls, type);
      return { ...cls, type, status };
    })
    .sort((a, b) => a.label.localeCompare(b.label));
}

// Token priority: deprecated(0) > custom(1) > standard(2). Lower -> stricter */
function tokenPriority(token: string): number {
  if ((TYPE_MAP.deprecated.list as readonly string[]).includes(token)) return 0;
  if ((TYPE_MAP.custom.list as readonly string[]).includes(token)) return 1;
  return 2;
}

/**
 * Collects tokens from both definition (var() values) and label,
 * then picks the strictest one: deprecated > custom > standard > longest.
 */
function pickStrictestToken(cls: CssClassDefinition): string | null {
  const fromDefinition = matchTokenInDefinition(cls.definition);
  const fromLabel = matchTokenInLabel(cls.label);

  if (!fromDefinition) return fromLabel;
  if (!fromLabel) return fromDefinition;

  const prioDef = tokenPriority(fromDefinition);
  const prioLabel = tokenPriority(fromLabel);

  if (prioDef !== prioLabel) return prioDef < prioLabel ? fromDefinition : fromLabel;
  return fromDefinition.length >= fromLabel.length ? fromDefinition : fromLabel;
}

/**
 * Fallback: match tokens against the class label itself
 * Used when the definition contains no `var()` (e.g. responsive breakpoint classes)
 * Label is prefixed with `-` so that segment-boundary tokens like `-xxl` match correctly
 */
function matchTokenInLabel(label: string): string | null {
  const normalised = `-${label.replaceAll('-n-', '-')}`;
  return pickBestToken(normalised);
}

// Extract all CSS variable names from `var()` expressions in a definition
function extractVarNames(definition: string): string[] {
  const matches = definition.matchAll(/var\(([^)]+)\)/g);
  return [...matches].map((m) => m[1].trim());
}

/**
 * checks whether a token matches inside a CSS variable name
 * Tokens starting with `-` (e.g. `-xxxs`) must appear at a segment boundary:
 *  followed by end-of-string or another `-`
 * Tokens without a leading `-` (e.g. `xs2`, `epods--font`) use simple `includes`
 */
function tokenMatchesVar(token: string, varName: string): boolean {
  if (token.startsWith('-')) {
    const idx = varName.indexOf(token);
    if (idx === -1) return false;
    const afterIdx = idx + token.length;
    return afterIdx === varName.length || varName[afterIdx] === '-';
  }
  return varName.includes(token);
}

// Find all matching tokens in a string; prioritize deprecated > custom > longest
function pickBestToken(str: string): string | null {
  const foundTokens = new Set<string>();
  for (const token of typeSet) {
    if (tokenMatchesVar(token, str)) {
      foundTokens.add(token);
    }
  }

  if (foundTokens.size === 0) return null;

  const tokens = [...foundTokens];

  const deprecated = tokens.find((t) => (TYPE_MAP.deprecated.list as readonly string[]).includes(t));

  const custom = tokens.find((t) => (TYPE_MAP.custom.list as readonly string[]).includes(t));

  return deprecated ?? custom ?? tokens.toSorted((a, b) => b.length - a.length)?.[0];
}

/**
 * Scans all `var()` usages in a CSS definition and returns the best
 * matching token from the type maps.
 *
 * Prioritizes deprecated > custom > standard (longest first).
 */
function matchTokenInDefinition(definition: string): string | null {
  const varNames = extractVarNames(definition);
  if (varNames.length === 0) return null;

  const normalised = varNames.map((v) => v.replaceAll('-negative-', '-'));

  for (const varName of normalised) {
    const token = pickBestToken(varName);
    if (token) return token;
  }

  return null;
}
