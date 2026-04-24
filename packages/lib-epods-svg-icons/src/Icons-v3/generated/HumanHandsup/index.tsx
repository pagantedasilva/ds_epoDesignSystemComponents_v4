/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const HumanHandsup = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="HumanHandsupIcon" ref={ref} {...props}>
        <path d="M106.66 480A149.33 149.33 0 0 1 192 345.17V32H234.66V181.33H277.33V32H320V345.6C372.05 369.92 405.33 422.4 405.33 480H362.66A106.66 106.66 0 1 0 149.33 480zM256 480A42.66 42.66 0 0 1 213.33 437.33C213.33 413.86 232.53 394.66 256 394.66A42.66 42.66 0 0 1 298.66 437.33A42.66 42.66 0 0 1 256 480M256 480" />
      </SvgIcon>
    );
  })
);

HumanHandsup.displayName = 'HumanHandsup';

export { HumanHandsup };
export type { IconComponentProps } from '../types';
