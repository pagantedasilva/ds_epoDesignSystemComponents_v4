/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ShoppingCart = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ShoppingCartIcon" ref={ref} {...props}>
        <path d="M384.63 128.00C407.45 128.00 426.44 107.94 426.44 84.90C426.44 62.08 407.45 43.09 384.63 43.09A42.66 42.66 0 0 0 341.53 84.90C341.53 107.94 361.59 128.00 384.63 128.00M42.44 468.90H112.63L132.47 427.09H448.63A21.33 21.33 0 0 0 469.53 404.90A21.33 21.33 0 0 0 466.55 395.09L390.60 257.06A42.66 42.66 0 0 0 353.48 235.09H194.55L175.35 200.10L174.49 196.90Q174.71 192.21 179.61 192.00H426.44V148.90H170.44A43.09 43.09 0 0 0 133.53 212.05L162.55 264.96L85.53 427.09H42.44zM170.44 128.00C193.48 128.00 213.53 107.94 213.53 84.90C213.53 62.08 193.48 43.09 170.44 43.09A42.66 42.66 0 0 0 128.63 84.90C128.63 107.94 147.61 128.00 170.44 128.00M170.44 128.00" />
      </SvgIcon>
    );
  })
);

ShoppingCart.displayName = 'ShoppingCart';

export { ShoppingCart };
export type { IconComponentProps } from '../types';
