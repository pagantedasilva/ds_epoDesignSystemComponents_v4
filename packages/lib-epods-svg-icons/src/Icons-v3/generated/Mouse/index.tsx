/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Mouse = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MouseIcon" ref={ref} {...props}>
        <path d="M235.09 488.96V320H84.90A170.66 170.66 0 0 0 235.09 488.96M84.90 192V276.90H427.09V192C427.09 98.13 350.08 20.90 256 20.90S84.90 98.13 84.90 192M276.90 488.96A170.66 170.66 0 0 0 427.09 320H276.90zM276.90 488.96" />
      </SvgIcon>
    );
  })
);

Mouse.displayName = 'Mouse';

export { Mouse };
export type { IconComponentProps } from '../types';
