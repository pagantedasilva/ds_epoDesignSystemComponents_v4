/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const WatchLater = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WatchLaterIcon" ref={ref} {...props}>
        <path d="M346.02 165.97L363.09 193.92L267.09 251.94V362.88H235.09V234.88zM256 468.90C372.90 468.90 468.90 372.90 468.90 256S372.90 43.09 256 43.09S43.09 139.09 43.09 256S139.09 468.90 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

WatchLater.displayName = 'WatchLater';

export { WatchLater };
export type { IconComponentProps } from '../types';
