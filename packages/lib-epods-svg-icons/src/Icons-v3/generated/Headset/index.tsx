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
        <path d="M256 491.09A192 192 0 0 0 448 299.09V148.90C448 113.92 418.98 84.90 384 84.90H320V256H404.90V299.09C404.90 381.86 339.2 448 256 448S107.09 381.86 107.09 299.09V256H192V84.90H128C93.01 84.90 64 113.92 64 148.90V299.09A192 192 0 0 0 256 491.09M256 491.09" />
      </SvgIcon>
    );
  })
);

Headset.displayName = 'Headset';

export { Headset };
export type { IconComponentProps } from '../types';
