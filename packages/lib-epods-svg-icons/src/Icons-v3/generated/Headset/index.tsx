/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Headset = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="HeadsetIcon" ref={ref} {...props}>
        <path d="M256 459.09A192 192 0 0 0 448 267.09V116.90C448 81.92 418.98 52.90 384 52.90H320V224H404.90V267.09C404.90 349.86 339.2 416 256 416S107.09 349.86 107.09 267.09V224H192V52.90H128C93.01 52.90 64 81.92 64 116.90V267.09A192 192 0 0 0 256 459.09M256 459.09" />
      </SvgIcon>
    );
  })
);

Headset.displayName = 'Headset';

export { Headset };
export type { IconComponentProps } from '../types';
