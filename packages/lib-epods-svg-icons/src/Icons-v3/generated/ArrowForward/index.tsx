/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArrowForward = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArrowForwardIcon" ref={ref} {...props}>
        <path d="M256 427.09L427.09 256L256 84.90L226.13 114.98L344.96 235.09H84.90V276.90H345.17L225.92 397.01zM256 427.09" />
      </SvgIcon>
    );
  })
);

ArrowForward.displayName = 'ArrowForward';

export { ArrowForward };
export type { IconComponentProps } from '../types';
