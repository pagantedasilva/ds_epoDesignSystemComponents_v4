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
        <path d="M107.09 240.23A211.2 211.2 0 0 0 404.90 240.23L363.09 197.14A151.46 151.46 0 0 1 148.90 197.14zM192 154.05A91.09 91.09 0 0 0 320 154.05L256 90.05zM20.90 325.14A333.86 333.86 0 0 0 491.09 325.14L448 282.05A271.57 271.57 0 0 1 64 282.05zM20.90 325.14" />
      </SvgIcon>
    );
  })
);

Wifi.displayName = 'Wifi';

export { Wifi };
export type { IconComponentProps } from '../types';
