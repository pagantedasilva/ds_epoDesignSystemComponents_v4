/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Share = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ShareIcon" ref={ref} {...props}>
        <path d="M384 168.96A61.86 61.86 0 0 0 445.86 107.09C445.86 72.96 418.13 43.94 384 43.94S322.13 72.96 322.13 107.09Q321.92 114.77 322.98 120.96L171.94 209.06Q153.81 192 128 192C93.01 192 64 221.01 64 256A64.42 64.42 0 0 0 171.94 302.93L321.92 389.97Q320.42 397.65 320 404.90C320 439.89 349.01 468.90 384 468.90S448 439.89 448 404.90S418.98 340.90 384 340.90A64 64 0 0 0 340.05 359.04L189.86 270.93Q191.36 263.46 191.78 256Q191.57 248.53 189.65 241.06L341.76 152.96A64 64 0 0 0 383.78 168.96M383.78 168.96" />
      </SvgIcon>
    );
  })
);

Share.displayName = 'Share';

export { Share };
export type { IconComponentProps } from '../types';
