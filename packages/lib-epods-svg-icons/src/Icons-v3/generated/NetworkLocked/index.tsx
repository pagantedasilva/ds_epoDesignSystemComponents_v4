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
        <path d="M448 171.09V203.09C448 221.01 433.92 235.09 416 235.09S384 221.01 384 203.09V171.09zM468.90 171.09C481.06 171.09 491.09 161.06 491.09 148.90V64A21.33 21.33 0 0 0 468.90 43.09H363.09A21.33 21.33 0 0 0 340.90 64V148.90C340.90 161.06 350.93 171.09 363.09 171.09V203.09A53.33 53.33 0 0 0 416 256A53.33 53.33 0 0 0 468.90 203.09zM416 299.09A96 96 0 0 1 320 203.09V196.90C307.2 184.96 299.09 167.89 299.09 148.90V84.90H20.90L427.09 491.09V298.02C422.82 298.02 420.05 299.09 416 299.09M416 299.09" />
      </SvgIcon>
    );
  })
);

NetworkLocked.displayName = 'NetworkLocked';

export { NetworkLocked };
export type { IconComponentProps } from '../types';
