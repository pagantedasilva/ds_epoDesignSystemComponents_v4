/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const StopCercle = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="StopCercleIcon" ref={ref} {...props}>
        <path d="M256 469.33A213.33 213.33 0 1 1 256 42.66A213.33 213.33 0 0 1 256 469.33M256 85.33A170.66 170.66 0 1 0 256 426.66A170.66 170.66 0 0 0 256 85.33M341.33 170.66H170.66V341.33H341.33zM341.33 170.66" />
      </SvgIcon>
    );
  })
);

StopCercle.displayName = 'StopCercle';

export { StopCercle };
export type { IconComponentProps } from '../types';
