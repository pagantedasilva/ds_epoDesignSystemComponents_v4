/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Security = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SecurityIcon" ref={ref} {...props}>
        <path d="M256 491.09L448 404.90V276.90C448 158.93 366.08 48 256 20.90C145.92 48 64 158.93 64 276.90V404.90zM256 256V65.06C334.93 90.02 394.02 167.89 404.90 256zM256 256V443.94L107.09 377.81V256zM256 256" />
      </SvgIcon>
    );
  })
);

Security.displayName = 'Security';

export { Security };
export type { IconComponentProps } from '../types';
