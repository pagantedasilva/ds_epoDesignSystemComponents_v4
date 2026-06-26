/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Streetview = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="StreetviewIcon" ref={ref} {...props}>
        <path d="M244.90 384C244.90 346.02 260.90 311.04 286.08 285.86L77.01 76.80A42.66 42.66 0 0 0 64 107.09V404.90C64 427.94 84.05 448 107.09 448H260.90A140.8 140.8 0 0 1 244.90 384M276.90 384A107.09 107.09 0 1 0 491.30 383.78A107.09 107.09 0 0 0 276.90 384M267.94 206.08A194.13 194.13 0 0 0 448 233.81V107.09C448 84.05 427.94 64 404.90 64H256V180.90C256 190.93 260.90 200.10 267.94 206.08M267.94 206.08" />
      </SvgIcon>
    );
  })
);

Streetview.displayName = 'Streetview';

export { Streetview };
export type { IconComponentProps } from '../types';
