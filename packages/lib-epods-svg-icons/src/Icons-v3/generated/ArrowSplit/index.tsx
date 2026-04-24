/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArrowSplit = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArrowSplitIcon" ref={ref} {...props}>
        <path d="M239.78 277.33V411.09L183.04 357.97L160 379.30L256 469.33L352 379.52L328.96 358.18L272.21 411.09V277.33zM272.21 234.66V100.90L328.96 154.02L352 132.69L256 42.66L160 132.48L183.04 153.81L239.78 100.90V234.66zM272.21 234.66" />
      </SvgIcon>
    );
  })
);

ArrowSplit.displayName = 'ArrowSplit';

export { ArrowSplit };
export type { IconComponentProps } from '../types';
