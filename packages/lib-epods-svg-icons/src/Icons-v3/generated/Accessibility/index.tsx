/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Accessibility = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccessibilityIcon" ref={ref} {...props}>
        <path d="M448 320H320V43.09H276.90V171.09H235.09V43.09H192V320H64V363.09H448zM256 468.90C279.04 468.90 299.09 449.92 299.09 427.09C299.09 404.05 279.04 384 256 384A43.94 43.94 0 0 0 212.90 427.09C212.90 449.92 232.96 468.90 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

Accessibility.displayName = 'Accessibility';

export { Accessibility };
export type { IconComponentProps } from '../types';
