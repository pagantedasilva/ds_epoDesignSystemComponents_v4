/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PinOff = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PinOffIcon" ref={ref} {...props}>
        <path d="M110.93 460.8L87.89 437.76L182.18 343.68V256L139.52 213.33V170.66H250.45V42.66H284.58V170.66H354.98L401.06 124.58L424.10 147.41zM161.06 456.53L353.06 264.53V426.45H373.97V469.33H161.06zM161.06 456.53" />
      </SvgIcon>
    );
  })
);

PinOff.displayName = 'PinOff';

export { PinOff };
export type { IconComponentProps } from '../types';
