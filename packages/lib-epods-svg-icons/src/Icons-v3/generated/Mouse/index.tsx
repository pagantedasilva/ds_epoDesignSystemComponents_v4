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
        <path d="M235.09 490.02V321.06H84.90A170.66 170.66 0 0 0 235.09 490.02M84.90 193.06V277.97H427.09V193.06C427.09 99.20 350.08 21.97 256 21.97S84.90 99.20 84.90 193.06M276.90 490.02A170.66 170.66 0 0 0 427.09 321.06H276.90zM276.90 490.02" />
      </SvgIcon>
    );
  })
);

Mouse.displayName = 'Mouse';

export { Mouse };
export type { IconComponentProps } from '../types';
