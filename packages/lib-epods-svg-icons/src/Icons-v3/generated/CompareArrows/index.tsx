/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CompareArrows = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CompareArrowsIcon" ref={ref} {...props}>
        <path d="M320 235.09L235.09 320L320 404.90V340.90H468.90V299.09H320zM192 212.90V276.90L276.90 192L192 107.09V171.09H43.09V212.90zM192 212.90" />
      </SvgIcon>
    );
  })
);

CompareArrows.displayName = 'CompareArrows';

export { CompareArrows };
export type { IconComponentProps } from '../types';
