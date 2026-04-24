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
        <path d="M255.89 448L40 64H472zM277.22 322.13L398.82 107.09H277.22zM234.56 322.13V107.09H112.96zM234.56 322.13" />
      </SvgIcon>
    );
  })
);

Details.displayName = 'Details';

export { Details };
export type { IconComponentProps } from '../types';
