/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PinOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PinOutlineIcon" ref={ref} {...props}>
        <path d="M341.33 256V426.66H362.66V469.33H149.33V426.66H170.66V256L128 213.33V170.66H238.93V42.66H273.06V170.66H384V213.33zM187.73 213.33L213.33 238.93V426.66H298.66V238.93L324.26 213.33zM187.73 213.33" />
      </SvgIcon>
    );
  })
);

PinOutline.displayName = 'PinOutline';

export { PinOutline };
export type { IconComponentProps } from '../types';
