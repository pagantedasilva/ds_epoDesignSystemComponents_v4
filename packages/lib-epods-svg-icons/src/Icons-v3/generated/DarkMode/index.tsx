/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DarkMode = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DarkModeIcon" ref={ref} {...props}>
        <path d="M256 448A192 192 0 1 1 445.86 285.01A115.2 115.2 0 1 0 285.01 445.86Q270.72 448 256 448M256 448" />
      </SvgIcon>
    );
  })
);

DarkMode.displayName = 'DarkMode';

export { DarkMode };
export type { IconComponentProps } from '../types';
