/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Favorite = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FavoriteIcon" ref={ref} {...props}>
        <path d="M256 56.96L225.06 84.90C114.98 185.17 43.09 250.02 43.09 331.09A115.2 115.2 0 0 0 160 448C196.90 448 232.96 430.08 256 403.20A128 128 0 0 0 352 448A115.2 115.2 0 0 0 468.90 331.09C468.90 250.02 397.01 183.89 286.93 84.05zM256 56.96" />
      </SvgIcon>
    );
  })
);

Favorite.displayName = 'Favorite';

export { Favorite };
export type { IconComponentProps } from '../types';
