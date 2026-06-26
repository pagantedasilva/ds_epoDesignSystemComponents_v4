/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ZoomOut = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ZoomOutIcon" ref={ref} {...props}>
        <path d="M148.90 320H256V299.09H148.90zM203.09 212.90A96 96 0 1 1 203.09 404.90A96 96 0 0 1 203.09 212.90M331.09 212.90L436.90 107.09L404.90 75.09L299.09 180.90V197.97L292.90 203.94A136.53 136.53 0 0 0 203.09 171.09A138.66 138.66 0 1 0 308.05 219.09L314.02 212.90zM331.09 212.90" />
      </SvgIcon>
    );
  })
);

ZoomOut.displayName = 'ZoomOut';

export { ZoomOut };
export type { IconComponentProps } from '../types';
