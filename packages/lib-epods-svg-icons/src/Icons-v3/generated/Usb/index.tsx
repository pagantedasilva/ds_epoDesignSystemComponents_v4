/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Usb = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="UsbIcon" ref={ref} {...props}>
        <path d="M320 363.09H404.90V276.90H384V235.09A42.66 42.66 0 0 0 340.90 192H276.90V126.93A46.93 46.93 0 1 0 234.88 126.93V192H170.88A42.66 42.66 0 0 0 128 235.09V279.04A46.93 46.93 0 0 0 101.97 320A46.93 46.93 0 1 0 195.84 320C195.84 302.08 186.02 286.93 171.09 279.04V235.09H235.09V404.90H192L256 491.09L320 404.90H276.90V235.09H340.90V276.90H320zM320 363.09" />
      </SvgIcon>
    );
  })
);

Usb.displayName = 'Usb';

export { Usb };
export type { IconComponentProps } from '../types';
