/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SignalCellularOff = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SignalCellularOffIcon" ref={ref} {...props}>
        <path d="M101.97 416L468.90 48L442.02 20.90L400 64H20.90L209.92 253.01L75.09 388.90zM448 491.09V124.16L264.96 306.98zM448 491.09" />
      </SvgIcon>
    );
  })
);

SignalCellularOff.displayName = 'SignalCellularOff';

export { SignalCellularOff };
export type { IconComponentProps } from '../types';
