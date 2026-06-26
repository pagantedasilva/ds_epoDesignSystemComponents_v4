/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PlaylistAddCheck = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PlaylistAddCheckIcon" ref={ref} {...props}>
        <path d="M459.09 267.09L491.09 235.09L341.97 84.90L244.90 180.90L276.90 212.90L341.97 148.90zM43.09 171.09V212.90H212.90V171.09zM299.09 384V340.90H43.09V384zM299.09 299.09V256H43.09V299.09zM299.09 299.09" />
      </SvgIcon>
    );
  })
);

PlaylistAddCheck.displayName = 'PlaylistAddCheck';

export { PlaylistAddCheck };
export type { IconComponentProps } from '../types';
