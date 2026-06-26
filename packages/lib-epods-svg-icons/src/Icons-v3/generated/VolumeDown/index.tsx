/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const VolumeDown = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VolumeDownIcon" ref={ref} {...props}>
        <path d="M107.09 320H192L299.09 427.09V84.90L192 192H107.09zM395.09 256A96 96 0 0 0 340.90 170.02V341.97A96 96 0 0 0 395.09 256M395.09 256" />
      </SvgIcon>
    );
  })
);

VolumeDown.displayName = 'VolumeDown';

export { VolumeDown };
export type { IconComponentProps } from '../types';
