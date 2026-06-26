/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Widgets = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WidgetsIcon" ref={ref} {...props}>
        <path d="M354.98 475.94L475.94 354.98L354.98 235.09H448V64H276.90V235.09H354.98L235.09 354.98V276.90H64V448H235.09V354.98zM64 64V235.09H235.09V64zM64 64" />
      </SvgIcon>
    );
  })
);

Widgets.displayName = 'Widgets';

export { Widgets };
export type { IconComponentProps } from '../types';
