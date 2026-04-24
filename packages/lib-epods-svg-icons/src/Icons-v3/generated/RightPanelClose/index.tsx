/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const RightPanelClose = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="RightPanelCloseIcon" ref={ref} {...props}>
        <path d="M160 341.33V170.66L245.33 256zM106.66 64Q89.17 64 76.58 76.58Q63.78 89.17 64 106.66V405.33Q64 422.82 76.58 435.41Q88.96 448.21 106.66 448H405.33Q423.04 448 435.41 435.41Q448.21 423.04 448 405.33V106.66Q448 88.96 435.41 76.58Q422.82 63.78 405.33 64zM341.33 106.66H405.33V405.33H341.33zM298.66 106.66V405.33H106.66V106.66zM298.66 106.66" />
      </SvgIcon>
    );
  })
);

RightPanelClose.displayName = 'RightPanelClose';

export { RightPanelClose };
export type { IconComponentProps } from '../types';
