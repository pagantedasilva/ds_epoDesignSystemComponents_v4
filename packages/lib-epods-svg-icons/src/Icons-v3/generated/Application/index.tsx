/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Application = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ApplicationIcon" ref={ref} {...props}>
        <path d="M448 469.33H64A42.66 42.66 0 0 1 21.33 426.66V85.33C21.33 61.86 40.53 42.66 64 42.66H448A42.66 42.66 0 0 1 490.66 85.33V426.66A42.66 42.66 0 0 1 448 469.33M448 362.66H64V426.66H448zM448 362.66" />
      </SvgIcon>
    );
  })
);

Application.displayName = 'Application';

export { Application };
export type { IconComponentProps } from '../types';
