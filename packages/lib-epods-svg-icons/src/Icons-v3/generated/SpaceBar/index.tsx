/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SpaceBar = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SpaceBarIcon" ref={ref} {...props}>
        <path d="M384 320H427.09V192H84.90V320H128V235.09H384zM384 320" />
      </SvgIcon>
    );
  })
);

SpaceBar.displayName = 'SpaceBar';

export { SpaceBar };
export type { IconComponentProps } from '../types';
