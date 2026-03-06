// @ts-nocheck
/**
 * CSS -> TS utility-db generator
 * !!! use node v22
 * Reads every lib/CSS/util-<NAME>.min.css and writes a corresponding
 * src/Pages/CssFramework/Utilities/utility_db/<NAME>.ts that default-exports
 * an array of { label, definition, group } objects – one per CSS class rule.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  formatRule,
  extractClassLabel,
  skipWhitespace,
  readSelector,
  readBlock,
  wrapInAtRule,
  esc,
  toVarName,
} from './helpers/index.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LIB_CSS_DIR = path.resolve(__dirname, '../../../../../lib/CSS');
const UTILITY_DB_DIR = path.resolve(__dirname, '..', 'utility_db');

// file to exclude from index.ts (allCssClasses). Files are still generated
const EXCLUDED_GROUPS = new Set(['grid']);

// PARSER

/**
 * Walks through minified CSS stylesheets and return an array of
 * { label, definition, group } objects
 */
function parseRules(css: string, group: string): CssRule[] {
  const results: CssRule[] = [];
  let pos = 0;

  while (pos < css.length) {
    pos = skipWhitespace(css, pos);

    const selectorResult = readSelector(css, pos);
    if (!selectorResult) break;

    const [selector, bracePos] = selectorResult;
    const [body, nextPos] = readBlock(css, bracePos);
    pos = nextPos;

    if (selector.startsWith('@')) {
      results.push(...wrapInAtRule(selector, parseRules(body, group)));
      continue;
    }

    const label = extractClassLabel(selector);
    if (!label) continue;

    results.push({ label, definition: formatRule(selector, body), group });
  }

  return results;
}

//  CODE-GENERATION

/**
 * Turns the parsed rules into a TypeScript source string:
 *  export default [ { label, definition, group }, ... ];
 */
function toTypeScript(rules: CssRule[]): string {
  const items = rules
    .map(
      (r) =>
        `  {\n` +
        `    label: '${esc(r.label)}',\n` +
        `    definition: '${esc(r.definition)}',\n` +
        `    group: '${esc(r.group)}',\n` +
        `  }`
    )
    .join(',\n');

  return (
    `// Auto-generated - do not edit manually\n` +
    `// Source: util-${rules[0]?.group ?? '?'}.min.css\n` +
    `\n` +
    `export default [\n${items},\n];\n`
  );
}

/**
 * Generates utility_db/index.ts that re-exports every group
 * and provides a combined allCssClasses array
 */
function generateIndex(groups: string[]): void {
  const groupExports = groups.map((s) => `export { default as ${toVarName(s)} } from './${s}';`).join('\n');

  const imports = groups.map((s) => `import ${toVarName(s)} from './${s}';`).join('\n');

  const spread = groups.map((s) => `  ...${toVarName(s)},`).join('\n');

  const content =
    `// Auto-generated - do not edit manually\n` +
    `\n` +
    `import type { CssClassDefinition } from './types';\n` +
    `export type { CssClassDefinition } from './types';\n` +
    `\n` +
    `// Section exports\n` +
    `${groupExports}\n` +
    `\n` +
    `// Combined array of all classes\n` +
    `${imports}\n` +
    `\n` +
    `export const allCssClasses: CssClassDefinition[] = [\n` +
    `${spread}\n` +
    `];\n`;

  const indexPath = path.join(UTILITY_DB_DIR, 'index.ts');
  fs.writeFileSync(indexPath, content, 'utf-8');
  console.log(`\n  index.ts  (${groups.length} groups)`);
}

// MAIN

function main(): void {
  // ensure output dir exists
  if (!fs.existsSync(UTILITY_DB_DIR)) {
    fs.mkdirSync(UTILITY_DB_DIR, { recursive: true });
  }

  // collect util-*.min.css and utilities-*.min.css
  const files = fs
    .readdirSync(LIB_CSS_DIR)
    .filter((f) => /^util(?:ities)?-.*\.min\.css$/.test(f))
    .sort((a, b) => a.localeCompare(b));

  if (!files.length) {
    console.log('No util(ities)-*.min.css files found in ', LIB_CSS_DIR);
    return;
  }

  console.log(`Found ${files.length} utility CSS files in ${LIB_CSS_DIR}\n`);

  const groups: string[] = [];

  for (const file of files) {
    // util-align.min.css  ->  group = "align"
    const group = file.replace(/^util(?:ities)?-/, '').replace(/\.min\.css$/, '');

    const css = fs.readFileSync(path.join(LIB_CSS_DIR, file), 'utf-8');
    const rules = parseRules(css, group);

    const tsPath = path.join(UTILITY_DB_DIR, `${group}.ts`);
    fs.writeFileSync(tsPath, toTypeScript(rules), 'utf-8');

    const excluded = EXCLUDED_GROUPS.has(group);
    if (!excluded) groups.push(group);

    console.log(`${file}  ->  ${group}.ts  (${rules.length} classes)${excluded ? '  [excluded from index]' : ''}`);
  }

  // generate index.ts
  generateIndex(groups);

  console.log('\n Done!');
}

main();
