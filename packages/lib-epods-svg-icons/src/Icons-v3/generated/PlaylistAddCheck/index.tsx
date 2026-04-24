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
        <path d="M448 288.64L480 256.64L330.88 106.45L233.81 202.45L265.81 234.45L330.88 170.45zM32 192.64V234.45H201.81V192.64zM288 405.54V362.45H32V405.54zM288 320.64V277.54H32V320.64zM288 320.64" />
      </SvgIcon>
    );
  })
);

PlaylistAddCheck.displayName = 'PlaylistAddCheck';

export { PlaylistAddCheck };
export type { IconComponentProps } from '../types';
