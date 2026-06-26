/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Brush = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BrushIcon" ref={ref} {...props}>
        <path d="M442.02 413.01C449.92 404.90 449.92 391.04 442.02 383.14L251.09 192L192 251.09L382.93 442.02A21.33 21.33 0 0 0 412.8 442.02zM148.90 212.90C183.89 212.90 212.90 183.89 212.90 148.90C212.90 101.97 174.93 64 128 64A110.93 110.93 0 0 0 43.09 107.09C61.01 107.09 84.90 120.96 84.90 148.90C84.90 183.89 113.92 212.90 148.90 212.90M148.90 212.90" />
      </SvgIcon>
    );
  })
);

Brush.displayName = 'Brush';

export { Brush };
export type { IconComponentProps } from '../types';
