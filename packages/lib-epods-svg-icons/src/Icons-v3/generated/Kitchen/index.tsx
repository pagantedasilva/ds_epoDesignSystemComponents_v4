/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Kitchen = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="KitchenIcon" ref={ref} {...props}>
        <path d="M171.09 256.00H212.90V148.90H171.09zM171.09 404.90H212.90V340.90H171.09zM384 320.00V427.09H128V320.00zM384 84.90V277.97H128V84.90zM384 468.90C407.04 468.90 427.09 450.98 427.09 427.09V84.90C427.09 62.08 407.04 43.09 384 43.09H128A42.66 42.66 0 0 0 84.90 84.90V427.09C84.90 450.98 104.96 468.90 128 468.90zM384 468.90" />
      </SvgIcon>
    );
  })
);

Kitchen.displayName = 'Kitchen';

export { Kitchen };
export type { IconComponentProps } from '../types';
