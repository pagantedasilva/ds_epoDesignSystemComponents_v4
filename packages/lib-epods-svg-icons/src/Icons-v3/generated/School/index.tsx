/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const School = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SchoolIcon" ref={ref} {...props}>
        <path d="M256 448L491.09 320V148.90H448V296.96L256 192L20.90 320zM107.09 231.04L256 148.90L404.90 231.04V145.06L256 64L107.09 145.06zM107.09 231.04" />
      </SvgIcon>
    );
  })
);

School.displayName = 'School';

export { School };
export type { IconComponentProps } from '../types';
