/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Replay = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ReplayIcon" ref={ref} {...props}>
        <path d="M256 383.36A170.66 170.66 0 0 0 427.09 213.54C427.09 119.25 349.86 42.45 256 42.45S84.90 119.25 84.90 213.54H128C128 142.50 184.96 85.54 256 85.54S384 142.50 384 213.54C384 284.37 327.04 341.54 256 341.54V255.36L148.90 362.45L256 469.54zM256 383.36" />
      </SvgIcon>
    );
  })
);

Replay.displayName = 'Replay';

export { Replay };
export type { IconComponentProps } from '../types';
