/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Block = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BlockIcon" ref={ref} {...props}>
        <path d="M256 84.90A171.52 171.52 0 0 1 391.04 360.96L151.04 120.96A170.66 170.66 0 0 1 256 84.90M84.90 256C84.90 216.96 97.92 180.05 121.17 151.04L360.74 391.04A171.52 171.52 0 0 1 84.90 256M256 468.90A212.48 212.48 0 0 0 468.90 256A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 256A212.48 212.48 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

Block.displayName = 'Block';

export { Block };
export type { IconComponentProps } from '../types';
