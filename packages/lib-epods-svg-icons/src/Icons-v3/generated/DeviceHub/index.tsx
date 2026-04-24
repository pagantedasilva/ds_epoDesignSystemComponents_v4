/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DeviceHub = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DeviceHubIcon" ref={ref} {...props}>
        <path d="M363.09 171.09H448V64H340.90V129.06L256 219.09L171.09 129.06V64H64V171.09H148.90L235.09 256V324.05A63.78 63.78 0 0 0 256 448A63.78 63.78 0 0 0 276.90 324.05V256zM363.09 171.09" />
      </SvgIcon>
    );
  })
);

DeviceHub.displayName = 'DeviceHub';

export { DeviceHub };
export type { IconComponentProps } from '../types';
