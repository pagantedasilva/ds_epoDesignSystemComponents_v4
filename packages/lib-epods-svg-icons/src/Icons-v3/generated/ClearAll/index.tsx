/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ClearAll = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ClearAllIcon" ref={ref} {...props}>
        <path d="M148.90 363.09H448V320H148.90zM64 148.90V192H363.09V148.90zM107.09 235.09V276.90H404.90V235.09zM107.09 235.09" />
      </SvgIcon>
    );
  })
);

ClearAll.displayName = 'ClearAll';

export { ClearAll };
export type { IconComponentProps } from '../types';
