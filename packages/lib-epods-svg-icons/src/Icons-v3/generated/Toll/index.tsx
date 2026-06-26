/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Toll = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TollIcon" ref={ref} {...props}>
        <path d="M64 256A126.93 126.93 0 0 1 148.90 135.04V91.09A169.6 169.6 0 0 0 20.90 256A169.6 169.6 0 0 0 148.90 420.90V376.96A126.93 126.93 0 0 1 64 256M320 128C391.04 128 448 184.96 448 256S391.04 384 320 384S192 327.04 192 256S248.96 128 320 128M320 427.09C413.86 427.09 491.09 350.08 491.09 256S413.86 84.90 320 84.90S148.90 162.13 148.90 256S226.13 427.09 320 427.09M320 427.09" />
      </SvgIcon>
    );
  })
);

Toll.displayName = 'Toll';

export { Toll };
export type { IconComponentProps } from '../types';
