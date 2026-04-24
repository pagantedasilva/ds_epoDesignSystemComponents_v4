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
        <path d="M43.09 192.64V234.45H212.90V192.64zM384 234.45H468.90V192.64H384V106.45H340.90V192.64H256V234.45H340.90V320.64H384zM299.09 405.54V362.45H43.09V405.54zM299.09 320.64V277.54H43.09V320.64zM299.09 320.64" />
      </SvgIcon>
    );
  })
);

PlaylistAdd.displayName = 'PlaylistAdd';

export { PlaylistAdd };
export type { IconComponentProps } from '../types';
