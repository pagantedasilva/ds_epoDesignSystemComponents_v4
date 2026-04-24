/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ThumbsUpDown = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ThumbsUpDownIcon" ref={ref} {...props}>
        <path d="M480 299.09C497.92 299.09 512 285.01 512 267.09V128Q512 114.13 503.04 104.96L396.8 0L379.73 17.06A21.33 21.33 0 0 0 372.69 34.13L387.62 107.09H276.69A20.48 20.48 0 0 0 256 128V155.09C256 158.93 257.06 161.92 258.13 165.97L307.2 279.04C311.89 289.92 322.98 299.09 336 299.09zM256 384V356.90C256 353.06 254.93 350.08 253.86 346.02L204.8 232.96C200.10 222.08 189.01 212.90 176 212.90H32C14.08 212.90 0 226.98 0 244.90V384Q0 397.65 8.96 407.04L115.2 512L132.26 494.93C136.10 491.09 139.30 484.90 139.30 477.86L124.37 404.90H235.30C247.25 404.90 256.21 395.94 256.21 384M256.21 384" />
      </SvgIcon>
    );
  })
);

ThumbsUpDown.displayName = 'ThumbsUpDown';

export { ThumbsUpDown };
export type { IconComponentProps } from '../types';
