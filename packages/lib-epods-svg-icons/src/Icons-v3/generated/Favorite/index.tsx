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
        <path d="M256 60.47L225.06 88.42C114.98 188.68 43.09 253.54 43.09 334.60A115.2 115.2 0 0 0 160 451.51C196.90 451.51 232.96 433.59 256 406.71A128 128 0 0 0 352 451.51A115.2 115.2 0 0 0 468.90 334.60C468.90 253.54 397.01 187.40 286.93 87.56zM256 60.47" />
      </SvgIcon>
    );
  })
);

Favorite.displayName = 'Favorite';

export { Favorite };
export type { IconComponentProps } from '../types';
