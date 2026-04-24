/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const NetworkLocked = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NetworkLockedIcon" ref={ref} {...props}>
        <path d="M448 160.00V192.00C448 209.92 433.92 224.00 416 224.00S384 209.92 384 192.00V160.00zM468.90 160.00C481.06 160.00 491.09 149.98 491.09 137.82V52.91A21.33 21.33 0 0 0 468.90 32.00H363.09A21.33 21.33 0 0 0 340.90 52.91V137.82C340.90 149.98 350.93 160.00 363.09 160.00V192.00A53.33 53.33 0 0 0 416 244.91A53.33 53.33 0 0 0 468.90 192.00zM416 288.00A96 96 0 0 1 320 192.00V185.82C307.20 173.87 299.09 156.80 299.09 137.82V73.82H20.90L427.09 480.00V286.94C422.82 286.94 420.05 288.00 416 288.00M416 288.00" />
      </SvgIcon>
    );
  })
);

NetworkLocked.displayName = 'NetworkLocked';

export { NetworkLocked };
export type { IconComponentProps } from '../types';
