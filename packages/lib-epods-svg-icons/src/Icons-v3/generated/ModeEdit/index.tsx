/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ModeEdit = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ModeEditIcon" ref={ref} {...props}>
        <path d="M442.05 361.96L403.01 322.92L323.01 402.92L362.05 441.96A21.33 21.33 0 0 0 391.92 441.96L442.05 391.83C449.94 383.93 449.94 369.85 442.05 361.96M64.02 143.93L299.97 379.88L379.97 299.88L144.02 63.93H64.02zM64.02 143.93" />
      </SvgIcon>
    );
  })
);

ModeEdit.displayName = 'ModeEdit';

export { ModeEdit };
export type { IconComponentProps } from '../types';
