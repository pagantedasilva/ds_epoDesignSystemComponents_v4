/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const OutgoingArrow = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="OutgoingArrowIcon" ref={ref} {...props}>
        <path d="M339.2 405.33V362.66H384V149.33H339.2V106.66H426.66V405.33zM337.06 234.88H168.96L227.2 178.98L196.26 149.33L85.33 256L196.26 362.66L227.2 333.01L168.96 277.33H337.06zM337.06 234.88" />
      </SvgIcon>
    );
  })
);

OutgoingArrow.displayName = 'OutgoingArrow';

export { OutgoingArrow };
export type { IconComponentProps } from '../types';
