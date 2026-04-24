/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Eject = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="EjectIcon" ref={ref} {...props}>
        <path d="M256 404.90L398.08 192H113.92zM107.09 148.90H404.90V107.09H107.09zM107.09 148.90" />
      </SvgIcon>
    );
  })
);

Eject.displayName = 'Eject';

export { Eject };
export type { IconComponentProps } from '../types';
