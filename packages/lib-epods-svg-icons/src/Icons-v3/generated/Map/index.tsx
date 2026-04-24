/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Map = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MapIcon" ref={ref} {...props}>
        <path d="M320.00 107.09V359.89L192.00 404.91V151.89zM436.91 448.00C443.09 448.00 448.00 443.09 448.00 436.91V115.20A10.66 10.66 0 0 0 440.11 105.17L320.00 64.00L192.00 108.80L78.08 65.07L75.09 64.00A10.66 10.66 0 0 0 64.00 75.09V396.80A10.66 10.66 0 0 0 72.11 406.83L192.00 448.00L320.00 403.20L433.92 446.93zM436.91 448.00" />
      </SvgIcon>
    );
  })
);

Map.displayName = 'Map';

export { Map };
export type { IconComponentProps } from '../types';
