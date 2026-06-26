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
        <path d="M442.02 362.02L402.98 322.98L322.98 402.98L362.02 442.02A21.33 21.33 0 0 0 391.89 442.02L442.02 391.89C449.92 384 449.92 369.92 442.02 362.02M64 144L299.94 379.94L379.94 299.94L144 64H64zM64 144" />
      </SvgIcon>
    );
  })
);

ModeEdit.displayName = 'ModeEdit';

export { ModeEdit };
export type { IconComponentProps } from '../types';
