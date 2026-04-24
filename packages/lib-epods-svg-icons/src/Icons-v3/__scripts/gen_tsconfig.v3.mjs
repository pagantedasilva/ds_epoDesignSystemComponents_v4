import { writeFileSync } from 'node:fs';
import { iconsBarrelV3 } from '../../../config-files/rollup.barrel.icons.v3.mjs';
import { GEN_COMMENT, TS_CONFIG_PATH } from './constants.mjs';

const tsconfig = {
  extends: './tsconfig.json',
  compilerOptions: {
    rootDir: 'src/Icons-v3/generated',
    declarationDir: 'lib/Icons-v3',
    declaration: true,
  },
  include: iconsBarrelV3.input,
};

writeFileSync(TS_CONFIG_PATH, GEN_COMMENT + JSON.stringify(tsconfig, null, 2));
console.log(`tsconfig config vor icons v3 generated via:  ${TS_CONFIG_PATH}`);
