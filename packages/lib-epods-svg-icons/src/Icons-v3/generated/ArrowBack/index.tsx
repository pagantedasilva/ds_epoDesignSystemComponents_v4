/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArrowBack = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArrowBackIcon" ref={ref} {...props}>
        <path d="M427.09 276.90V235.09H166.82L286.08 114.98L256 85.33L84.90 256L256 427.09L285.86 397.01L167.04 276.90zM427.09 276.90" />
      </SvgIcon>
    );
  })
);

ArrowBack.displayName = 'ArrowBack';

export { ArrowBack };
export type { IconComponentProps } from '../types';
