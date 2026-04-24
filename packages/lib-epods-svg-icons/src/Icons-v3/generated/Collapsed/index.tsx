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
        <path d="M341.86 311.89L432.53 402.56L402.24 432.64L311.57 341.97L266.34 387.41L266.56 266.66H387.09zM124.69 245.33H245.22V124.58L200.42 170.02L109.76 79.36L79.46 109.44L170.13 200.10zM124.69 245.33" />
      </SvgIcon>
    );
  })
);

Collapsed.displayName = 'Collapsed';

export { Collapsed };
export type { IconComponentProps } from '../types';
