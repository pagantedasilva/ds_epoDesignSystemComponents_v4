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
        <path d="M255.88 469.36A42.66 42.66 0 0 1 225.80 456.77L55.13 286.10A42.66 42.66 0 0 1 55.13 225.94L225.80 55.28C242.44 38.42 269.32 38.42 285.96 55.28L456.63 225.94C473.48 242.58 473.48 269.46 456.63 286.10L285.96 456.77A42.66 42.66 0 0 1 255.88 469.36M234.55 362.69H277.21V234.69H234.55zM234.55 192.02H277.21V149.36H234.55zM234.55 192.02" />
      </SvgIcon>
    );
  })
);

AlertRhombus.displayName = 'AlertRhombus';

export { AlertRhombus };
export type { IconComponentProps } from '../types';
