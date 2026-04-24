/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const HourglassEmpty = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="HourglassEmptyIcon" ref={ref} {...props}>
        <path d="M256 267.09L340.90 352V427.09H171.09V352zM340.90 160L256 244.90L171.09 160V84.90H340.90zM128 468.90H384V340.90L299.09 256L384 171.09V43.09H128V171.09L212.90 256L128 340.90zM128 468.90" />
      </SvgIcon>
    );
  })
);

HourglassEmpty.displayName = 'HourglassEmpty';

export { HourglassEmpty };
export type { IconComponentProps } from '../types';
