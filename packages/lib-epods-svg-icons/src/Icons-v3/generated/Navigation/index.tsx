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
        <path d="M256 458.45L416 68.48L401.06 53.54L256 117.54L110.93 53.54L96 68.48zM256 458.45" />
      </SvgIcon>
    );
  })
);

Navigation.displayName = 'Navigation';

export { Navigation };
export type { IconComponentProps } from '../types';
