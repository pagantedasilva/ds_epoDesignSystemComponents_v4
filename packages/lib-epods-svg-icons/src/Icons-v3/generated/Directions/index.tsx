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
        <path d="M299.09 203.09L372.90 276.90L299.09 352V299.09H192A21.33 21.33 0 0 1 171.09 276.90V192H212.90V256H299.09zM462.93 270.93C471.04 261.97 471.04 248.96 462.93 241.06L270.93 49.06A21.33 21.33 0 0 0 241.06 49.06L49.06 241.06A21.33 21.33 0 0 0 49.06 270.93L241.06 462.93A21.33 21.33 0 0 0 270.93 462.93zM462.93 270.93" />
      </SvgIcon>
    );
  })
);

Directions.displayName = 'Directions';

export { Directions };
export type { IconComponentProps } from '../types';
