/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Expand = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ExpandIcon" ref={ref} {...props}>
        <path d="M174.93 166.18L265.6 256.85L235.52 286.72L144.85 196.26L99.41 241.49L99.62 120.96H220.16zM291.84 433.92L412.37 433.70V313.17L367.36 358.4L276.69 267.73L246.82 297.81L337.28 388.48zM291.84 433.92" />
      </SvgIcon>
    );
  })
);

Expand.displayName = 'Expand';

export { Expand };
export type { IconComponentProps } from '../types';
