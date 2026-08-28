/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Polyline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PolylineIcon" ref={ref} {...props}>
        <path d="M320 42.66V96L170.66 170.66H64V298.66H155.73L213.33 364.8V469.33H341.33V341.33H249.6L192 275.20V208L320 144V170.66H448V42.66zM256 384H298.66V426.66H256zM106.66 213.33H149.33V256H106.66zM362.66 85.33H405.33V128H362.66z" />
      </SvgIcon>
    );
  })
);

Polyline.displayName = 'Polyline';

export { Polyline };
export type { IconComponentProps } from '../types';
