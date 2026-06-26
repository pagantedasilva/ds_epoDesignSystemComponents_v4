/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Desk = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DeskIcon" ref={ref} {...props}>
        <path d="M64 384H448A21.33 21.33 0 0 0 448 341.33V106.66H405.33V149.33H320V106.66H277.33V341.33H106.66V106.66H64V341.33A21.33 21.33 0 0 0 64 384M341.33 288V277.33H384V288A10.66 10.66 0 0 1 373.33 298.66H352A10.66 10.66 0 0 1 341.33 288M341.33 202.66V192H384V202.66A10.66 10.66 0 0 1 373.33 213.33H352A10.66 10.66 0 0 1 341.33 202.66M341.33 202.66" />
      </SvgIcon>
    );
  })
);

Desk.displayName = 'Desk';

export { Desk };
export type { IconComponentProps } from '../types';
