/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Wifi = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WifiIcon" ref={ref} {...props}>
        <path d="M107.09 235.09A211.2 211.2 0 0 0 404.90 235.09L363.09 192A151.46 151.46 0 0 1 148.90 192zM192 148.90A91.09 91.09 0 0 0 320 148.90L256 84.90zM20.90 320A333.86 333.86 0 0 0 491.09 320L448 276.90A271.57 271.57 0 0 1 64 276.90zM20.90 320" />
      </SvgIcon>
    );
  })
);

Wifi.displayName = 'Wifi';

export { Wifi };
export type { IconComponentProps } from '../types';
