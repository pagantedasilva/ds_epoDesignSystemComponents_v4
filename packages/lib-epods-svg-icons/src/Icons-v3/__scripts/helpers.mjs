import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { GEN_COMMENT } from './constants.mjs';

export function toPascalCase(name) {
  return name
    .split(/[-_]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

export function decodeUnicodeRefs(raw) {
  return raw.replaceAll(/&#x([0-9A-Fa-f]+);/g, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)));
}

export function getSuffixIndex(name) {
  const matched = name.match(/-(\d+)$/);
  return matched ? Number.parseInt(matched[1], 10) : null;
}

export function createTargetDirectory(dir, allowedRoot) {
  if (allowedRoot) {
    const resolved = resolve(dir);
    const root = resolve(allowedRoot);
    if (!resolved.startsWith(root)) {
      throw new Error(`Refusing to delete "${resolved}": it's outside the allowed root "${root}"`);
    }
  }
  if (existsSync(dir)) {
    rmSync(dir, { recursive: true, force: true });
  }
  mkdirSync(dir, { recursive: true });
}

function getAttr(element, name) {
  const attrPattern = new RegExp(`${name}="([^"]*)"`, 's');
  const match = element.match(attrPattern);
  return match?.[1];
}

/**
 * rounds decimal precision in SVG path data (e.g. 426.6666666666667 -> 426.67) to reduce generated file size without visible quality loss
 */
export function optimizePathData(pathData) {
  return pathData.replaceAll(/(\d+\.\d{2})\d+/g, '$1');
}

export function parseSvgContent(file) {
  if (!existsSync(file)) {
    throw new Error(`Font file not found: ${file}`);
  }

  console.log(`Reading font file: ${file}`);
  const svgContent = readFileSync(file, 'utf-8');

  const glyphRegex = /<glyph\s[^>]*\/>/gs;

  const allGlyphs = [];
  let match;
  while ((match = glyphRegex.exec(svgContent)) !== null) {
    const element = match[0];

    const glyphName = getAttr(element, 'glyph-name');
    const unicode = getAttr(element, 'unicode');
    const horizAdvX = getAttr(element, 'horiz-adv-x');
    const pathData = getAttr(element, 'd');

    if (!glyphName || !pathData) continue;
    allGlyphs.push({ glyphName, unicode, horizAdvX, pathData });
  }
  console.log(`Total glyphs parsed: ${allGlyphs.length}`);
  return allGlyphs;
}

// loads a barrel manifest JSON file containing an array of ligature strings
export function loadBarrelManifest(manifestPath) {
  if (!existsSync(manifestPath)) {
    console.log(`Barrel manifest not found at ${manifestPath}: all icons will be included in the rollup barrel.`);
    return null;
  }
  const raw = readFileSync(manifestPath, 'utf-8');
  const ligatures = JSON.parse(raw);

  console.log(`Barrel manifest loaded: ${ligatures.length} ligatures from ${manifestPath}`);
  return new Set(ligatures);
}

///////////////////////////////////////
// Content generators
///////////////////////////////////////

export function indexFileContent(icons, isInternal) {
  const subPath = isInternal ? '' : 'generated/';
  const indexExports = icons
    .map((icon) => `export { ${icon.componentName} } from './${subPath}${icon.componentName}';`)
    .join('\n');

  const indexFileContent = `${GEN_COMMENT}
${indexExports}

export { SvgIcon } from './SvgIcon';
export type { SvgIconProps, SvgIconSize, IconComponentProps } from './types';
`;

  return indexFileContent;
}

export function rollupBarrelContent(icons) {
  const barrelExports = icons
    .map(
      (icon) => `
    'src/Icons-v3/generated/${icon.componentName}/index.tsx',`
    )
    .join('');

  const barrelFileContent = `export const iconsBarrelV3 = {
  input: [
    'src/Icons-v3/generated/index.ts',
    'src/Icons-v3/generated/types.ts',${barrelExports}
    ]
  };
`;

  return barrelFileContent;
}

// Create component
export function createSVGComponent(icon) {
  const optimizedPath = optimizePathData(icon.pathData);
  return `${GEN_COMMENT}
import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '${icon.viewBox}';

const ${icon.componentName} = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="${icon.componentName}Icon" ref={ref} {...props}>
        <path d="${optimizedPath}" />
      </SvgIcon>
    );
  })
);

${icon.componentName}.displayName = '${icon.componentName}';

export { ${icon.componentName} };
export type { IconComponentProps } from '../types';
`;
}

// Create Storybook data
export function createStorybookData(icons, path) {
  const indexExports = icons.reduce((acc, icon, idx) => {
    acc = idx === 0 ? `\n  ${icon.componentName},\n` : `${acc}  ${icon.componentName},\n`;
    return acc;
  }, '');

  // follow the accepted data format
  const dataEntries = icons
    .map((icon) => {
      const ligatures = icon.ligatures.length ? `${icon.glyphName}, ${icon.ligatures.join(', ')}` : icon.glyphName;
      return `  {
    data: {
      v: 'v3',
      title: '${icon.componentName}',
      text: '${icon.componentName}',
      tag: (size: string, color?: string) => <${icon.componentName} color={color} size={size} />,
      ligature: '${ligatures}',
      description: "import { ${icon.componentName} } from '${path}';",
    },
  },`;
    })
    .join('\n');

  const storybookContent = `${GEN_COMMENT}
import React from 'react';
import {${indexExports}} from '@epo/epods-svg-icons';  //  '../../../../../lib-epods-svg-icons/src/Icons-v3/generated'; - for dev test

export const dataV3 = [
${dataEntries}
];
`;
  return storybookContent;
}
