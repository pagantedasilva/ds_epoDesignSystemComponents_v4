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
        <path d="M384 168.53A61.86 61.86 0 0 0 445.86 106.66C445.86 72.53 418.13 43.52 384 43.52S322.13 72.53 322.13 106.66Q321.92 114.34 322.98 120.53L171.94 208.64Q153.81 191.57 128 191.57C93.01 191.57 64 220.58 64 255.57A64.42 64.42 0 0 0 171.94 302.50L321.92 389.54Q320.42 397.22 320 404.48C320 439.46 349.01 468.48 384 468.48S448 439.46 448 404.48S418.98 340.48 384 340.48A64 64 0 0 0 340.05 358.61L189.86 270.50Q191.36 263.04 191.78 255.57Q191.57 248.10 189.65 240.64L341.76 152.53A64 64 0 0 0 383.78 168.53M383.78 168.53" />
      </SvgIcon>
    );
  })
);

Share.displayName = 'Share';

export { Share };
export type { IconComponentProps } from '../types';
