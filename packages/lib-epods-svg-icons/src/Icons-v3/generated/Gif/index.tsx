/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Gif = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="GifIcon" ref={ref} {...props}>
        <path d="M404.90 288H340.90V267.09H384V235.09H340.90V192H308.90V320H404.90zM192 320C204.8 320 212.90 309.97 212.90 299.09V288H139.09V224H180.90V256H212.90V212.90C212.90 202.02 205.01 192 192 192H128A20.48 20.48 0 0 0 107.09 212.90V299.09C107.09 309.97 114.98 320 128 320zM244.90 320H276.90V192H244.90zM244.90 320" />
      </SvgIcon>
    );
  })
);

Gif.displayName = 'Gif';

export { Gif };
export type { IconComponentProps } from '../types';
