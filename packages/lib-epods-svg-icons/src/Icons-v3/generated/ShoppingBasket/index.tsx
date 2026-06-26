/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ShoppingBasket = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ShoppingBasketIcon" ref={ref} {...props}>
        <path d="M256 148.90C279.04 148.90 299.09 168.96 299.09 192S279.04 235.09 256 235.09S212.90 215.04 212.90 192S232.96 148.90 256 148.90M192 320H320L256 413.86zM366.93 320H468.90A21.33 21.33 0 0 0 491.09 299.09C473.6 229.97 454.18 163.2 436.05 94.93A42.66 42.66 0 0 0 395.09 64H116.90C97.06 64 81.06 76.80 75.94 94.93L21.97 292.90Q20.69 296.10 20.90 299.09A21.33 21.33 0 0 0 43.09 320H145.06L238.08 459.94A21.33 21.33 0 0 0 256 468.90A21.33 21.33 0 0 0 273.92 459.94zM366.93 320" />
      </SvgIcon>
    );
  })
);

ShoppingBasket.displayName = 'ShoppingBasket';

export { ShoppingBasket };
export type { IconComponentProps } from '../types';
