/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ChangeHistory = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ChangeHistoryIcon" ref={ref} {...props}>
        <path d="M256 427.09L468.90 84.90H43.09zM256 346.02L120.10 128H392.10zM256 346.02" />
      </SvgIcon>
    );
  })
);

ChangeHistory.displayName = 'ChangeHistory';

export { ChangeHistory };
export type { IconComponentProps } from '../types';
