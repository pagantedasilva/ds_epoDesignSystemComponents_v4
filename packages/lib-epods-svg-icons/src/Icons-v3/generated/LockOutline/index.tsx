/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LockOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LockOutlineIcon" ref={ref} {...props}>
        <path d="M384 84.90V299.09H128V84.90zM189.86 384V340.90H322.13V384C322.13 420.05 292.05 450.13 256 450.13S189.86 419.84 189.86 384M384 340.90C407.04 340.90 427.09 321.92 427.09 299.09V84.90C427.09 62.08 407.04 43.09 384 43.09H128A42.66 42.66 0 0 0 84.90 84.90V299.09C84.90 321.92 104.96 340.90 128 340.90H148.90V384A107.09 107.09 0 0 0 363.09 384V340.90zM256 148.90A43.94 43.94 0 0 0 212.90 192C212.90 215.04 232.96 235.09 256 235.09S299.09 215.04 299.09 192S279.04 148.90 256 148.90M256 148.90" />
      </SvgIcon>
    );
  })
);

LockOutline.displayName = 'LockOutline';

export { LockOutline };
export type { IconComponentProps } from '../types';
