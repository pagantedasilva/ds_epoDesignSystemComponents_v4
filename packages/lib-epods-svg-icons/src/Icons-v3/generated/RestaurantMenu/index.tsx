/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const RestaurantMenu = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="RestaurantMenuIcon" ref={ref} {...props}>
        <path d="M317.01 266.02L286.08 235.09L433.06 87.89L403.20 58.02L256 204.8L108.8 57.6L78.93 87.68L286.93 295.68C272 328.74 283.09 374.61 316.8 408.74C357.97 449.70 416 456.74 446.93 425.81C478.08 394.88 471.04 335.78 429.86 294.82C395.94 260.69 350.08 250.88 316.8 265.81M172.8 226.98L82.98 317.01A85.33 85.33 0 0 0 82.98 436.90L232.96 288zM172.8 226.98" />
      </SvgIcon>
    );
  })
);

RestaurantMenu.displayName = 'RestaurantMenu';

export { RestaurantMenu };
export type { IconComponentProps } from '../types';
