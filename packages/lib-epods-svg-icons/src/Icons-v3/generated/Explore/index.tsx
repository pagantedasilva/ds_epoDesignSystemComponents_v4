/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Explore = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ExploreIcon" ref={ref} {...props}>
        <path d="M302.93 209.06L384 384L209.06 302.93L128 128zM256 468.90A212.48 212.48 0 0 0 468.90 256A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 256A212.48 212.48 0 0 0 256 468.90M256 279.04C268.8 279.04 279.04 269.01 279.04 256C279.04 243.20 269.01 232.96 256 232.96C243.2 232.96 232.96 242.98 232.96 256C232.96 268.8 242.98 279.04 256 279.04M256 279.04" />
      </SvgIcon>
    );
  })
);

Explore.displayName = 'Explore';

export { Explore };
export type { IconComponentProps } from '../types';
