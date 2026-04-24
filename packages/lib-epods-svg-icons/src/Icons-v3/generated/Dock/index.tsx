/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Dock = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DockIcon" ref={ref} {...props}>
        <path d="M340.90 192V404.90H171.09V192zM340.90 490.02C363.94 490.02 384 470.82 384 448V148.90C384 126.08 363.94 107.09 340.90 107.09H171.09A42.66 42.66 0 0 0 128 148.90V448C128 471.04 148.05 491.09 171.09 491.09zM171.09 20.90V64H340.90V20.90zM171.09 20.90" />
      </SvgIcon>
    );
  })
);

Dock.displayName = 'Dock';

export { Dock };
export type { IconComponentProps } from '../types';
