/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LineWeight = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LineWeightIcon" ref={ref} {...props}>
        <path d="M64 427.09H448V340.90H64zM64 235.09V299.09H448V235.09zM64 84.90V107.09H448V84.90zM64 148.90V192H448V148.90zM64 148.90" />
      </SvgIcon>
    );
  })
);

LineWeight.displayName = 'LineWeight';

export { LineWeight };
export type { IconComponentProps } from '../types';
