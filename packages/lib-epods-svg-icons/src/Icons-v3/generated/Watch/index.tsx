/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Watch = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WatchIcon" ref={ref} {...props}>
        <path d="M128 256C128 184.96 184.96 128 256 128S384 184.96 384 256S327.04 384 256 384S128 327.04 128 256M427.09 256A170.66 170.66 0 0 0 362.02 122.02L340.90 0H171.09L149.97 122.02A170.66 170.66 0 0 0 84.90 256A170.66 170.66 0 0 0 149.97 389.97L171.09 512H340.90L362.02 389.97A170.66 170.66 0 0 0 427.09 256M427.09 256" />
      </SvgIcon>
    );
  })
);

Watch.displayName = 'Watch';

export { Watch };
export type { IconComponentProps } from '../types';
