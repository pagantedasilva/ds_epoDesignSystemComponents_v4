/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const VolumeMute = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VolumeMuteIcon" ref={ref} {...props}>
        <path d="M160 320H246.18L352 427.09V84.90L246.18 192H160zM160 320" />
      </SvgIcon>
    );
  })
);

VolumeMute.displayName = 'VolumeMute';

export { VolumeMute };
export type { IconComponentProps } from '../types';
