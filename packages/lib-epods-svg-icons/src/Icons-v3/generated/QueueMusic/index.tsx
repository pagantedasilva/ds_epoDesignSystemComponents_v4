/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const QueueMusic = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="QueueMusicIcon" ref={ref} {...props}>
        <path d="M363.09 384H468.90V340.90H404.90V148.90C404.90 113.92 375.89 84.90 340.90 84.90S276.90 113.92 276.90 148.90S305.92 212.90 340.90 212.90C347.94 212.90 355.84 210.98 363.09 209.06zM64 171.09V212.90H235.09V171.09zM320 299.09V256H64V299.09zM320 384V340.90H64V384zM320 384" />
      </SvgIcon>
    );
  })
);

QueueMusic.displayName = 'QueueMusic';

export { QueueMusic };
export type { IconComponentProps } from '../types';
