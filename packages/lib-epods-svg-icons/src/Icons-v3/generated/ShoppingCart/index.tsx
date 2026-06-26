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
        <path d="M363.09 128C385.92 128 404.90 107.94 404.90 84.90C404.90 62.08 385.92 43.09 363.09 43.09A42.66 42.66 0 0 0 320 84.90C320 107.94 340.05 128 363.09 128M20.90 468.90H91.09L110.93 427.09H427.09A21.33 21.33 0 0 0 448 404.90A21.33 21.33 0 0 0 445.01 395.09L369.06 257.06A42.66 42.66 0 0 0 331.94 235.09H173.01L153.81 200.10L152.96 196.90Q153.17 192.21 158.08 192H404.90V148.90H148.90A43.09 43.09 0 0 0 112 212.05L141.01 264.96L64 427.09H20.90zM148.90 128C171.94 128 192 107.94 192 84.90C192 62.08 171.94 43.09 148.90 43.09A42.66 42.66 0 0 0 107.09 84.90C107.09 107.94 126.08 128 148.90 128M148.90 128" />
      </SvgIcon>
    );
  })
);

ShoppingCart.displayName = 'ShoppingCart';

export { ShoppingCart };
export type { IconComponentProps } from '../types';
