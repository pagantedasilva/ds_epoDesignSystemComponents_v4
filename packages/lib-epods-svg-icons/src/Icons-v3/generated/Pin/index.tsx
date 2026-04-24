/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Pin = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PinIcon" ref={ref} {...props}>
        <path d="M341.33 256V426.66H362.66V469.33H149.33V426.66H170.66V256L128 213.33V170.66H238.93V42.66H273.06V170.66H384V213.33zM341.33 256" />
      </SvgIcon>
    );
  })
);

Pin.displayName = 'Pin';

export { Pin };
export type { IconComponentProps } from '../types';
