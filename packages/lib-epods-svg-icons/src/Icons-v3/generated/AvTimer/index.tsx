/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AvTimer = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AvTimerIcon" ref={ref} {...props}>
        <path d="M128 256C128 267.94 136.96 276.90 148.90 276.90A21.33 21.33 0 0 0 171.09 256A21.33 21.33 0 0 0 148.90 235.09A20.48 20.48 0 0 0 128 256M384 256C384 244.05 375.04 235.09 363.09 235.09A21.33 21.33 0 0 0 340.90 256A21.33 21.33 0 0 0 363.09 276.90C375.04 276.90 384 267.94 384 256M235.09 448H256A192 192 0 1 0 64 256C64 318.93 93.86 373.97 140.8 408.96V410.02L285.86 264.96L256 235.09L139.94 349.86A149.33 149.33 0 0 1 107.09 256C107.09 172.8 173.01 107.09 256 107.09S404.90 173.01 404.90 256A149.33 149.33 0 0 1 276.90 404.05V363.09H235.09zM235.09 148.90A21.33 21.33 0 0 0 256 171.09A21.33 21.33 0 0 0 276.90 148.90C276.90 136.96 267.94 128 256 128A20.48 20.48 0 0 0 235.09 148.90M235.09 148.90" />
      </SvgIcon>
    );
  })
);

AvTimer.displayName = 'AvTimer';

export { AvTimer };
export type { IconComponentProps } from '../types';
