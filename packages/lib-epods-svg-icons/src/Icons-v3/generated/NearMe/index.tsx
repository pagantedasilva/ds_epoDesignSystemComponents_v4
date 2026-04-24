/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const NearMe = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NearMeIcon" ref={ref} {...props}>
        <path d="M448 448L286.93 64H266.02L209.92 209.92L64 266.02V286.93zM448 448" />
      </SvgIcon>
    );
  })
);

NearMe.displayName = 'NearMe';

export { NearMe };
export type { IconComponentProps } from '../types';
