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
        <path d="M256 404.90A170.66 170.66 0 0 0 427.09 235.09C427.09 140.80 349.86 64 256 64S84.90 140.80 84.90 235.09H128C128 164.05 184.96 107.09 256 107.09S384 164.05 384 235.09C384 305.92 327.04 363.09 256 363.09V276.90L148.90 384L256 491.09zM256 404.90" />
      </SvgIcon>
    );
  })
);

Replay.displayName = 'Replay';

export { Replay };
export type { IconComponentProps } from '../types';
