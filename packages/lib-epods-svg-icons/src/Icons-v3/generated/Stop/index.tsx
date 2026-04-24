/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Stop = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="StopIcon" ref={ref} {...props}>
        <path d="M128 384H384V128H128zM128 384" />
      </SvgIcon>
    );
  })
);

Stop.displayName = 'Stop';

export { Stop };
export type { IconComponentProps } from '../types';
