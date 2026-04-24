/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ViewHeadline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ViewHeadlineIcon" ref={ref} {...props}>
        <path d="M84.90 404.90H427.09V363.09H84.90zM84.90 276.90V320H427.09V276.90zM84.90 107.09V148.90H427.09V107.09zM84.90 192V235.09H427.09V192zM84.90 192" />
      </SvgIcon>
    );
  })
);

ViewHeadline.displayName = 'ViewHeadline';

export { ViewHeadline };
export type { IconComponentProps } from '../types';
