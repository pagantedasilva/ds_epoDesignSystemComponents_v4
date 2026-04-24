/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Directions = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DirectionsIcon" ref={ref} {...props}>
        <path d="M299.10 203.09L372.91 276.90L299.10 352.00V299.09H192.00A21.33 21.33 0 0 1 171.10 276.90V192.00H212.91V256.00H299.10zM462.94 270.93C471.04 261.97 471.04 248.96 462.94 241.06L270.94 49.06A21.33 21.33 0 0 0 241.07 49.06L49.07 241.06A21.33 21.33 0 0 0 49.07 270.93L241.07 462.93A21.33 21.33 0 0 0 270.94 462.93zM462.94 270.93" />
      </SvgIcon>
    );
  })
);

Directions.displayName = 'Directions';

export { Directions };
export type { IconComponentProps } from '../types';
