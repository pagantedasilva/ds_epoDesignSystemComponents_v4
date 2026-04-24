/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MedicalBag = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MedicalBagIcon" ref={ref} {...props}>
        <path d="M213.33 448L170.66 405.33V362.66H106.66C82.13 362.66 66.56 341.33 64 320L42.66 106.66C40.10 85.33 54.18 64 85.33 64H426.66C457.81 64 471.89 85.33 469.33 106.66L448 320C445.44 341.33 427.94 362.66 405.33 362.66H341.33V405.33L298.66 448zM213.33 405.33H298.66V362.66H213.33zM234.66 298.66H277.33V234.66H341.33V192H277.33V128H234.66V192H170.66V234.66H234.66zM234.66 298.66" />
      </SvgIcon>
    );
  })
);

MedicalBag.displayName = 'MedicalBag';

export { MedicalBag };
export type { IconComponentProps } from '../types';
