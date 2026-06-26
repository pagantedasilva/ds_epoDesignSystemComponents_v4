/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const HumanMaleBoard = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="HumanMaleBoardIcon" ref={ref} {...props}>
        <path d="M426.66 149.33A42.66 42.66 0 0 1 469.33 192V426.66A42.66 42.66 0 0 1 426.66 469.33H201.81A85.33 85.33 0 0 0 213.33 426.66H426.66V192H234.66V149.33zM320 362.66V320H192V42.66H149.33V170.66H106.66V42.66H64V213.33H32V320C32 343.46 51.2 362.66 74.66 362.66zM170.66 426.66A42.66 42.66 0 1 0 85.33 426.66A42.66 42.66 0 0 0 170.66 426.66M170.66 426.66" />
      </SvgIcon>
    );
  })
);

HumanMaleBoard.displayName = 'HumanMaleBoard';

export { HumanMaleBoard };
export type { IconComponentProps } from '../types';
