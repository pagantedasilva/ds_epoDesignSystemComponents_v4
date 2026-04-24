import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const __filename = fileURLToPath(import.meta.url);
export const __dirname = dirname(__filename);

// Configuration
export const FONT_FILE = process.argv[2] || resolve(__dirname, 'EPO-DS-Icon-Font-V3(0.8.0).svg');
export const ICONS_V3_DIR = resolve(__dirname, '..');
export const GENERATED_DIR = resolve(ICONS_V3_DIR, 'generated');

// Build
export const MODULE_BARREL_PATH = resolve(GENERATED_DIR, 'index.ts');
export const HELPERS_PATH = resolve(ICONS_V3_DIR, '__scripts');
export const ROLLUP_BARREL_PATH = resolve(__dirname, '..', '..', '..', 'config-files', 'rollup.barrel.icons.v3.mjs');
export const BARREL_MANIFEST_PATH = resolve(__dirname, 'barrel-manifest.json');
export const TS_CONFIG_PATH = resolve(ICONS_V3_DIR, '..', '..', 'tsconfig.build.v3.gen.json');

// Storybook
export const STORYBOOK_DATA_PATH = resolve(
  __dirname,
  '..',
  '..',
  '..',
  '..',
  'lib-epods-react-components',
  'src',
  'Components',
  'Icon',
  'storybook',
  'DataV3.tsx'
);
export const IMPORT_BASE = '@epo/epods-svg-icons';

export const GEN_COMMENT = `/**
 * Do not edit the file directly, it was auto-generated
 */\n`;
