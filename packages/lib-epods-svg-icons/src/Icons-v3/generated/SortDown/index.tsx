/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SortDown = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SortDownIcon" ref={ref} {...props}>
        <path d="M64 276.90V235.09H320V276.90zM64 128H448V171.09H64zM64 384V340.90H192V384zM64 384" />
      </SvgIcon>
    );
  })
);

SortDown.displayName = 'SortDown';

export { SortDown };
export type { IconComponentProps } from '../types';
