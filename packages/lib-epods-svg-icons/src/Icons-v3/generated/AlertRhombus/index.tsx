/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AlertRhombus = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AlertRhombusIcon" ref={ref} {...props}>
        <path d="M256 469.33A42.66 42.66 0 0 1 225.92 456.74L55.25 286.08A42.66 42.66 0 0 1 55.25 225.92L225.92 55.25C242.56 38.4 269.44 38.4 286.08 55.25L456.74 225.92C473.6 242.56 473.6 269.44 456.74 286.08L286.08 456.74A42.66 42.66 0 0 1 256 469.33M234.66 362.66H277.33V234.66H234.66zM234.66 192H277.33V149.33H234.66zM234.66 192" />
      </SvgIcon>
    );
  })
);

AlertRhombus.displayName = 'AlertRhombus';

export { AlertRhombus };
export type { IconComponentProps } from '../types';
