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
        <path d="M256.01 138.44C279.05 138.44 299.10 158.50 299.10 181.54S279.05 224.63 256.01 224.63S212.92 204.58 212.92 181.54S232.97 138.44 256.01 138.44M192.01 309.54H320.01L256.01 403.40zM366.94 309.54H468.92A21.33 21.33 0 0 0 491.10 288.63C473.61 219.51 454.20 152.74 436.06 84.47A42.66 42.66 0 0 0 395.10 53.54H116.92C97.08 53.54 81.08 66.34 75.96 84.47L21.98 282.44Q20.70 285.64 20.92 288.63A21.33 21.33 0 0 0 43.10 309.54H145.08L238.09 449.48A21.33 21.33 0 0 0 256.01 458.44A21.33 21.33 0 0 0 273.93 449.48zM366.94 309.54" />
      </SvgIcon>
    );
  })
);

ShoppingBasket.displayName = 'ShoppingBasket';

export { ShoppingBasket };
export type { IconComponentProps } from '../types';
