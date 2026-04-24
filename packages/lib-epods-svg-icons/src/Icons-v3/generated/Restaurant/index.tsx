/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Restaurant = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="RestaurantIcon" ref={ref} {...props}>
        <path d="M340.90 384C340.90 421.97 388.90 468.90 448 468.90V43.09H395.09V212.90H340.90zM235.09 320V468.90H276.90V320A85.33 85.33 0 0 0 196.90 235.09V43.09H144V235.09A85.33 85.33 0 0 0 64 320V468.90H107.09V320H148.90V468.90H192V320zM235.09 320" />
      </SvgIcon>
    );
  })
);

Restaurant.displayName = 'Restaurant';

export { Restaurant };
export type { IconComponentProps } from '../types';
