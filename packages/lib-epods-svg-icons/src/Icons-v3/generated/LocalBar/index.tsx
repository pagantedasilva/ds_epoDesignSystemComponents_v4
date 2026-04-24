/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LocalBar = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LocalBarIcon" ref={ref} {...props}>
        <path d="M158.93 363.09H353.06L391.04 404.90H120.96zM448 404.90L276.90 212.90V107.09H384V64H128V107.09H235.09V212.90L64 404.90V448H448zM448 404.90" />
      </SvgIcon>
    );
  })
);

LocalBar.displayName = 'LocalBar';

export { LocalBar };
export type { IconComponentProps } from '../types';
