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
        <path d="M255.92 447.99A192 192 0 1 1 445.79 285.01A115.2 115.2 0 1 0 284.94 445.86Q270.64 447.99 255.92 447.99M255.92 447.99" />
      </SvgIcon>
    );
  })
);

DarkMode.displayName = 'DarkMode';

export { DarkMode };
export type { IconComponentProps } from '../types';
