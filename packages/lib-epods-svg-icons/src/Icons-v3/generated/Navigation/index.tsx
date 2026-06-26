/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Navigation = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NavigationIcon" ref={ref} {...props}>
        <path d="M256 468.90L416 78.93L401.06 64L256 128L110.93 64L96 78.93zM256 468.90" />
      </SvgIcon>
    );
  })
);

Navigation.displayName = 'Navigation';

export { Navigation };
export type { IconComponentProps } from '../types';
