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
        <path d="M148.90 320H235.09L340.90 427.09V84.90L235.09 192H148.90zM148.90 320" />
      </SvgIcon>
    );
  })
);

VolumeMute.displayName = 'VolumeMute';

export { VolumeMute };
export type { IconComponentProps } from '../types';
