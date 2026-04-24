/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PartyMode = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PartyModeIcon" ref={ref} {...props}>
        <path d="M256.00 128A106.66 106.66 0 0 1 363.09 235.09Q362.88 245.76 360.96 256H316.16C318.08 249.17 320.00 242.13 320.00 235.09C320.00 200.10 290.98 171.09 256.00 171.09H171.09A106.66 106.66 0 0 1 256.00 128M256.00 342.18A107.09 107.09 0 0 1 151.04 214.18H195.84C194.13 221.01 192.00 228.05 192.00 235.09C192.00 270.08 221.01 299.09 256.00 299.09H340.90A106.66 106.66 0 0 1 256.00 342.18M427.09 406.18C449.92 406.18 468.90 386.13 468.90 363.09V107.09C468.90 84.05 449.92 64 427.09 64H84.90A42.66 42.66 0 0 0 43.09 107.09V363.09C43.09 386.13 62.08 406.18 84.90 406.18H153.17L192.00 448H320.00L359.04 406.18zM427.09 406.18" />
      </SvgIcon>
    );
  })
);

PartyMode.displayName = 'PartyMode';

export { PartyMode };
export type { IconComponentProps } from '../types';
