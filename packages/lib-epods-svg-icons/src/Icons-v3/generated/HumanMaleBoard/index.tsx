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
        <path d="M432 149.33A42.66 42.66 0 0 1 474.66 192V426.66A42.66 42.66 0 0 1 432 469.33H207.14A85.33 85.33 0 0 0 218.66 426.66H432V192H240V149.33zM325.33 362.66V320H197.33V42.66H154.66V170.66H112V42.66H69.33V213.33H37.33V320C37.33 343.46 56.53 362.66 80 362.66zM176 426.66A42.66 42.66 0 1 0 90.66 426.66A42.66 42.66 0 0 0 176 426.66M176 426.66" />
      </SvgIcon>
    );
  })
);

HumanMaleBoard.displayName = 'HumanMaleBoard';

export { HumanMaleBoard };
export type { IconComponentProps } from '../types';
