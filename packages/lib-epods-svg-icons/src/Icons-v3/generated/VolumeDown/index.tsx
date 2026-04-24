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
        <path d="M112 320H196.90L304 427.09V84.90L196.90 192H112zM400 256A96 96 0 0 0 345.81 170.02V341.97A96 96 0 0 0 400 256M400 256" />
      </SvgIcon>
    );
  })
);

VolumeDown.displayName = 'VolumeDown';

export { VolumeDown };
export type { IconComponentProps } from '../types';
