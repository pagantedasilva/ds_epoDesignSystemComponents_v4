/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Forward = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ForwardIcon" ref={ref} {...props}>
        <path d="M256 340.90V427.09L427.09 256L256 84.90V171.09H84.90V340.90zM256 340.90" />
      </SvgIcon>
    );
  })
);

Forward.displayName = 'Forward';

export { Forward };
export type { IconComponentProps } from '../types';
