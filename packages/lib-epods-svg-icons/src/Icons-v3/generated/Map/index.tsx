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
        <path d="M320 107.09V359.89L192 404.90V151.89zM436.90 448C443.09 448 448 443.09 448 436.90V115.2A10.66 10.66 0 0 0 440.10 105.17L320 64L192 108.80L78.08 65.06L75.09 64A10.66 10.66 0 0 0 64 75.09V396.8A10.66 10.66 0 0 0 72.10 406.82L192 448L320 403.20L433.92 446.93zM436.90 448" />
      </SvgIcon>
    );
  })
);

Map.displayName = 'Map';

export { Map };
export type { IconComponentProps } from '../types';
