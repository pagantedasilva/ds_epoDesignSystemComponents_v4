/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const KeyboardTab = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="KeyboardTabIcon" ref={ref} {...props}>
        <path d="M438.08 384H479.89V128H438.08zM258.02 354.13L287.89 384L415.89 256L287.89 128L258.02 157.86L334.82 235.09H32.10V276.90H335.04zM258.02 354.13" />
      </SvgIcon>
    );
  })
);

KeyboardTab.displayName = 'KeyboardTab';

export { KeyboardTab };
export type { IconComponentProps } from '../types';
