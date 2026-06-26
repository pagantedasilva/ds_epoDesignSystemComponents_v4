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
        <path d="M43.09 448H448V384H43.09zM427.09 340.90C439.04 340.90 448 331.94 448 320V192C448 180.05 439.04 171.09 427.09 171.09H64A20.48 20.48 0 0 0 43.09 192V320C43.09 331.94 52.05 340.90 64 340.90zM43.09 64V128H448V64zM43.09 64" />
      </SvgIcon>
    );
  })
);

ViewDay.displayName = 'ViewDay';

export { ViewDay };
export type { IconComponentProps } from '../types';
