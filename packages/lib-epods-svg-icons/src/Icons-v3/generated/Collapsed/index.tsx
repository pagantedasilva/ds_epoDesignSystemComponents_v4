/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Collapsed = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CollapsedIcon" ref={ref} {...props}>
        <path d="M341.97 322.56L432.64 413.22L402.34 443.30L311.68 352.64L266.45 398.08L266.66 277.33H387.2zM124.8 256H245.33V135.25L200.53 180.69L109.86 90.02L79.57 120.10L170.24 210.77zM124.8 256" />
      </SvgIcon>
    );
  })
);

Collapsed.displayName = 'Collapsed';

export { Collapsed };
export type { IconComponentProps } from '../types';
