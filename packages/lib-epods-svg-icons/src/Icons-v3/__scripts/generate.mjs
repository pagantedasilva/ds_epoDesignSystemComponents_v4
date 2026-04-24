#!/usr/bin/env node

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import {
  BARREL_MANIFEST_PATH,
  FONT_FILE,
  GENERATED_DIR,
  HELPERS_PATH,
  ICONS_V3_DIR,
  IMPORT_BASE,
  MODULE_BARREL_PATH,
  ROLLUP_BARREL_PATH,
  STORYBOOK_DATA_PATH,
} from './constants.mjs';
import {
  createSVGComponent,
  createStorybookData,
  createTargetDirectory,
  decodeUnicodeRefs,
  getSuffixIndex,
  indexFileContent,
  loadBarrelManifest,
  parseSvgContent,
  rollupBarrelContent,
  toPascalCase,
} from './helpers.mjs';

function classifyGlyphs(allGlyphs) {
  const baseGlyphs = [];
  const aliasMap = new Map(); // baseName -> [ { ligature } ]  (only from -2, -3, ...)

  for (const glyph of allGlyphs) {
    const idx = getSuffixIndex(glyph.glyphName);

    if (idx === null) {
      baseGlyphs.push(glyph);
    } else if (idx === 1) {
      continue;
    } else {
      const baseName = glyph.glyphName.replace(/-\d+$/, '');
      const ligature = decodeUnicodeRefs(glyph.unicode);
      if (!aliasMap.has(baseName)) aliasMap.set(baseName, []);
      aliasMap.get(baseName).push({ ligature });
    }
  }

  return { baseGlyphs, aliasMap };
}

function deduplicateIcons(baseGlyphs, aliasMap) {
  const seenPaths = new Map(); // pathData -> componentName
  const icons = [];

  for (const glyph of baseGlyphs) {
    const componentName = toPascalCase(glyph.glyphName);

    if (seenPaths.has(glyph.pathData)) {
      console.log(`Skipping "${componentName}": duplicate path of "${seenPaths.get(glyph.pathData)}"`);
      continue;
    }

    seenPaths.set(glyph.pathData, componentName);

    const aliases = aliasMap.get(glyph.glyphName) || [];
    icons.push({
      componentName,
      glyphName: glyph.glyphName,
      pathData: glyph.pathData,
      viewBox: `0 0 ${glyph.horizAdvX} 512`,
      unicode: decodeUnicodeRefs(glyph.unicode),
      ligatures: aliases.map((a) => a.ligature),
    });
  }

  return icons;
}

function filterBarrelIcons(icons) {
  const manifestLigatures = loadBarrelManifest(BARREL_MANIFEST_PATH);
  if (!manifestLigatures) return icons;

  return icons.filter((icon) => {
    const allLigatures = [icon.glyphName, ...icon.ligatures];
    return allLigatures.some((lig) => manifestLigatures.has(lig));
  });
}

function writeGeneratedFiles(icons, barrelIcons) {
  createTargetDirectory(GENERATED_DIR, ICONS_V3_DIR);

  for (const icon of icons) {
    const dir = resolve(GENERATED_DIR, icon.componentName);
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, 'index.tsx'), createSVGComponent(icon));
  }

  writeFileSync(MODULE_BARREL_PATH, indexFileContent(barrelIcons, true));
  console.log(`Wrote module barrel index: ${MODULE_BARREL_PATH}`);

  for (const file of ['SvgIcon.tsx', 'types.ts']) {
    const dest = resolve(GENERATED_DIR, file);
    mkdirSync(dirname(dest), { recursive: true });
    cpSync(resolve(HELPERS_PATH, file), dest);
    console.log(`Underlying file ${file} copied to: ${GENERATED_DIR}`);
  }

  writeFileSync(ROLLUP_BARREL_PATH, rollupBarrelContent(barrelIcons));
  console.log(`Rollup barrel populated via: ${ROLLUP_BARREL_PATH} (${barrelIcons.length}/${icons.length} icons)`);

  writeFileSync(STORYBOOK_DATA_PATH, createStorybookData(barrelIcons, IMPORT_BASE));
  console.log(`Storybook data populated via: ${STORYBOOK_DATA_PATH}`);
}

function printSummary({ allGlyphs, baseGlyphs, aliasMap, icons, barrelIcons }) {
  console.log('\n--- Summary ---');
  console.log(`Total glyphs in font:         ${allGlyphs.length}`);
  console.log(`Base glyphs:                  ${baseGlyphs.length}`);
  console.log(`Alternative ligatures:        ${[...aliasMap.values()].reduce((s, a) => s + a.length, 0)}`);
  console.log(`Path-data duplicates:         ${baseGlyphs.length - icons.length}`);
  console.log(`Components generated:         ${icons.length}`);
  console.log(`Rollup barrel icons includes: ${barrelIcons.length} (of ${icons.length})`);
  console.log(`Rollup barrel generated via:  ${ROLLUP_BARREL_PATH}`);
  console.log(`Storybook data generated vis: ${STORYBOOK_DATA_PATH}`);
}

function generateSVGComponentsV3() {
  let allGlyphs;
  try {
    allGlyphs = parseSvgContent(FONT_FILE);
  } catch (err) {
    console.error(`Failed to parse font file: ${err.message}`);
    process.exit(1);
  }

  const { baseGlyphs, aliasMap } = classifyGlyphs(allGlyphs);
  const icons = deduplicateIcons(baseGlyphs, aliasMap);
  const barrelIcons = filterBarrelIcons(icons);

  try {
    writeGeneratedFiles(icons, barrelIcons);
  } catch (err) {
    console.error(`Failed to write generated files: ${err.message}`);
    process.exit(1);
  }

  printSummary({ allGlyphs, baseGlyphs, aliasMap, icons, barrelIcons });
}

generateSVGComponentsV3();
