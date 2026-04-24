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
        <path d="M310.68 270.72L279.75 239.79L426.73 92.59L396.87 62.72L249.67 209.50L102.47 62.30L72.60 92.38L280.60 300.38C265.67 333.44 276.76 379.31 310.47 413.44C351.64 454.40 409.67 461.44 440.60 430.51C471.75 399.58 464.71 340.48 423.53 299.52C389.61 265.39 343.75 255.58 310.47 270.51M166.47 231.68L76.65 321.71A85.33 85.33 0 0 0 76.65 441.60L226.63 292.70zM166.47 231.68" />
      </SvgIcon>
    );
  })
);

RestaurantMenu.displayName = 'RestaurantMenu';

export { RestaurantMenu };
export type { IconComponentProps } from '../types';
