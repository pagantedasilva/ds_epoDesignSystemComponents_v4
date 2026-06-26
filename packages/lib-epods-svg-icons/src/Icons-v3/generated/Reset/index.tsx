/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Reset = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ResetIcon" ref={ref} {...props}>
        <path d="M277.33 448A192 192 0 0 1 85.33 256H21.33L104.53 172.8L105.81 170.02L192 256H128A149.33 149.33 0 1 0 171.94 150.61L141.65 120.32A192 192 0 1 1 277.33 448M277.33 448" />
      </SvgIcon>
    );
  })
);

Reset.displayName = 'Reset';

export { Reset };
export type { IconComponentProps } from '../types';
