/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ScreenShare = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ScreenShareIcon" ref={ref} {...props}>
        <path d="M276.90 203.09L363.09 283.09L276.90 363.09V317.01C193.92 305.06 161.06 248.96 148.90 192C178.98 231.89 218.02 250.02 276.90 250.02zM427.09 128H512V84.90H0V128H84.90A42.66 42.66 0 0 0 43.09 171.09V384C43.09 407.89 61.01 427.09 84.90 427.09H427.09A42.66 42.66 0 0 0 468.90 384V171.09C468.90 148.05 449.92 128 427.09 128M427.09 128" />
      </SvgIcon>
    );
  })
);

ScreenShare.displayName = 'ScreenShare';

export { ScreenShare };
export type { IconComponentProps } from '../types';
