/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ViewList = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ViewListIcon" ref={ref} {...props}>
        <path d="M192 404.90H448V320H192zM192 107.09V192H448V107.09zM192 212.90V299.09H448V212.90zM84.90 320V404.90H171.09V320zM84.90 107.09V192H171.09V107.09zM84.90 212.90V299.09H171.09V212.90zM84.90 212.90" />
      </SvgIcon>
    );
  })
);

ViewList.displayName = 'ViewList';

export { ViewList };
export type { IconComponentProps } from '../types';
