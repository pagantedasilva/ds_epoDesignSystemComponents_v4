import fs from 'fs';
import path from 'path';

const indexPath = path.resolve('src/Components/index.ts');
const outputPath = path.resolve('config-files/rollup.barrel.mjs');

const content = fs.readFileSync(indexPath, 'utf-8');

const lines = content
  .split('\n')
  .map((line) => line.trim())
  .filter((line) => line.startsWith('export') && line.includes("from './"));

const componentPaths = lines
  .map((line) => {
    const match = line.match(/from\s+'\.\/(.+?)';?$/);
    if (!match) return null;
    const componentName = match[1];
    return `src/Components/${componentName}/index.tsx`;
  })
  .filter(Boolean);


let existingPaths = [];
if (fs.existsSync(outputPath)) {
  const raw = fs.readFileSync(outputPath, 'utf-8');
  const match = raw.match(/input:\s*\[(.*?)\]/s);
  if (match) {
    existingPaths = match[1]
      .split(',')
      .map((p) => p.trim().replace(/^'|'$/g, ''))
      .filter((p) => p);
  }
}

const combinedPaths = Array.from(new Set([...existingPaths, ...componentPaths]));

const barrelContent = `export const barrel = {
  input: [
${combinedPaths.map(p => `    '${p}'`).join(',\n')}
  ]
};
`;

fs.writeFileSync(outputPath, barrelContent, 'utf-8');

console.log(JSON.stringify(componentPaths, null, 2));

