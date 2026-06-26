/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Done = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DoneIcon" ref={ref} {...props}>
        <path d="M192 165.97L418.13 392.96L448 363.09L192 107.09L72.96 225.92L101.97 256zM192 165.97" />
      </SvgIcon>
    );
  })
);

Done.displayName = 'Done';

export { Done };
export type { IconComponentProps } from '../types';
