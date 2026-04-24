/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArrowDownward = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArrowDownwardIcon" ref={ref} {...props}>
        <path d="M427.09 256L256 84.90L84.90 256L116.05 285.86L235.09 167.03V427.09H276.90V166.82L397.01 286.08zM427.09 256" />
      </SvgIcon>
    );
  })
);

ArrowDownward.displayName = 'ArrowDownward';

export { ArrowDownward };
export type { IconComponentProps } from '../types';
