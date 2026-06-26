/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LocalParking = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LocalParkingIcon" ref={ref} {...props}>
        <path d="M282.02 276.90A43.09 43.09 0 0 1 282.02 362.88H212.90V276.90zM276.90 448C347.94 448 404.90 391.04 404.90 320S347.94 192 276.90 192H212.90V64H128V448zM276.90 448" />
      </SvgIcon>
    );
  })
);

LocalParking.displayName = 'LocalParking';

export { LocalParking };
export type { IconComponentProps } from '../types';
