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
        <path d="M256 148.90A106.66 106.66 0 0 1 363.09 256Q362.88 266.66 360.95 276.90H316.16C318.08 270.08 320 263.04 320 256C320 221.01 290.98 192 256 192H171.09A106.66 106.66 0 0 1 256 148.90M256 363.09A107.09 107.09 0 0 1 151.04 235.09H195.84C194.13 241.92 192 248.96 192 256C192 290.98 221.01 320 256 320H340.90A106.66 106.66 0 0 1 256 363.09M427.09 427.09C449.92 427.09 468.90 407.04 468.90 384V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V384C43.09 407.04 62.08 427.09 84.90 427.09H153.17L192 468.90H320L359.04 427.09zM427.09 427.09" />
      </SvgIcon>
    );
  })
);

PartyMode.displayName = 'PartyMode';

export { PartyMode };
export type { IconComponentProps } from '../types';
