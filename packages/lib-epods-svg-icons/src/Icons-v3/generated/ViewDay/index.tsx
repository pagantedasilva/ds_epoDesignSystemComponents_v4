/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ViewDay = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ViewDayIcon" ref={ref} {...props}>
        <path d="M53.54 448H458.45V384H53.54zM437.54 340.90C449.49 340.90 458.45 331.94 458.45 320V192C458.45 180.05 449.49 171.09 437.54 171.09H74.45A20.48 20.48 0 0 0 53.54 192V320C53.54 331.94 62.50 340.90 74.45 340.90zM53.54 64V128H458.45V64zM53.54 64" />
      </SvgIcon>
    );
  })
);

ViewDay.displayName = 'ViewDay';

export { ViewDay };
export type { IconComponentProps } from '../types';
