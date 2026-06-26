/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Mic = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MicIcon" ref={ref} {...props}>
        <path d="M369.06 276.90H404.90A148.05 148.05 0 0 0 276.90 133.97V64H235.09V133.97A148.05 148.05 0 0 0 107.09 276.90H142.93C142.93 212.90 196.90 168.96 256 168.96S369.06 212.90 369.06 276.90M256 212.90C221.01 212.90 192 241.92 192 276.90V404.90C192 439.89 221.01 468.90 256 468.90S320 439.89 320 404.90V276.90C320 241.92 290.98 212.90 256 212.90M256 212.90" />
      </SvgIcon>
    );
  })
);

Mic.displayName = 'Mic';

export { Mic };
export type { IconComponentProps } from '../types';
