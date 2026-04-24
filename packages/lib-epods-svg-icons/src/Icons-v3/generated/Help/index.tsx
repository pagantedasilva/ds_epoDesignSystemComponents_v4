/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Help = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="HelpIcon" ref={ref} {...props}>
        <path d="M321.06 272C333.01 283.94 340.90 301.01 340.90 320A84.90 84.90 0 1 1 171.09 320H212.90C212.90 343.04 232.96 363.09 256 363.09S299.09 343.04 299.09 320C299.09 308.05 293.97 298.02 286.08 290.13L260.05 263.04A85.33 85.33 0 0 1 235.09 203.09V192H276.90C276.90 224 286.93 235.94 302.08 251.94zM276.90 107.09V148.90H235.09V107.09zM256 468.90A212.48 212.48 0 0 0 468.90 256A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 256A212.48 212.48 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

Help.displayName = 'Help';

export { Help };
export type { IconComponentProps } from '../types';
