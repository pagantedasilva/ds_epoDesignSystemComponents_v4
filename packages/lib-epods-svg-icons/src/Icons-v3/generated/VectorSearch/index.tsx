/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const VectorSearch = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VectorSearchIcon" ref={ref} {...props}>
        <path d="M83.2 364.8A138.66 138.66 0 0 0 293.33 184.96L405.33 72.53L375.46 42.66L263.25 154.66A138.66 138.66 0 0 0 88.74 163.62L83.41 168.53A138.66 138.66 0 0 0 83.41 364.80M249.38 334.50A96 96 0 1 1 113.70 198.82A96 96 0 0 1 249.38 334.50M469.33 341.33H426.66V397.65L353.28 324.26A192 192 0 0 1 333.65 364.8L395.52 426.66H341.33V469.33H469.33z" />
      </SvgIcon>
    );
  })
);

VectorSearch.displayName = 'VectorSearch';

export { VectorSearch };
export type { IconComponentProps } from '../types';
