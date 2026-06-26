/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PlaylistAdd = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PlaylistAddIcon" ref={ref} {...props}>
        <path d="M43.09 171.09V212.90H212.90V171.09zM384 212.90H468.90V171.09H384V84.90H340.90V171.09H256V212.90H340.90V299.09H384zM299.09 384V340.90H43.09V384zM299.09 299.09V256H43.09V299.09zM299.09 299.09" />
      </SvgIcon>
    );
  })
);

PlaylistAdd.displayName = 'PlaylistAdd';

export { PlaylistAdd };
export type { IconComponentProps } from '../types';
