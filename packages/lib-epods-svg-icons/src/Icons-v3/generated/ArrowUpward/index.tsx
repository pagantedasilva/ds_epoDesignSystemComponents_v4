/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArrowUpward = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArrowUpwardIcon" ref={ref} {...props}>
        <path d="M84.90 256L256 427.09L427.09 256L395.94 226.13L276.90 344.96V84.90H235.09V345.17L114.98 225.92zM84.90 256" />
      </SvgIcon>
    );
  })
);

ArrowUpward.displayName = 'ArrowUpward';

export { ArrowUpward };
export type { IconComponentProps } from '../types';
