/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Check = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CheckIcon" ref={ref} {...props}>
        <path d="M192 167.04L418.13 393.17L448 362.88L192 106.88L72.96 225.70L102.82 256zM192 167.04" />
      </SvgIcon>
    );
  })
);

Check.displayName = 'Check';

export { Check };
export type { IconComponentProps } from '../types';
