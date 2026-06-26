/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Details = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DetailsIcon" ref={ref} {...props}>
        <path d="M256 448L40.10 64H472.10zM277.33 322.13L398.93 107.09H277.33zM234.66 322.13V107.09H113.06zM234.66 322.13" />
      </SvgIcon>
    );
  })
);

Details.displayName = 'Details';

export { Details };
export type { IconComponentProps } from '../types';
