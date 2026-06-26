/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const VideoCall = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VideoCallIcon" ref={ref} {...props}>
        <path d="M299.09 235.09V276.90H235.09V340.90H192V276.90H128V235.09H192V171.09H235.09V235.09zM363.09 288L448 372.90V139.09L363.09 224V148.90A21.33 21.33 0 0 0 340.90 128H84.90A20.48 20.48 0 0 0 64 148.90V363.09C64 375.04 72.96 384 84.90 384H340.90A21.33 21.33 0 0 0 363.09 363.09zM363.09 288" />
      </SvgIcon>
    );
  })
);

VideoCall.displayName = 'VideoCall';

export { VideoCall };
export type { IconComponentProps } from '../types';
