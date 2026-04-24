/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const QueueMusic = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="QueueMusicIcon" ref={ref} {...props}>
        <path d="M352.64 405.54H458.45V362.45H394.45V170.45C394.45 135.46 365.44 106.45 330.45 106.45S266.45 135.46 266.45 170.45S295.46 234.45 330.45 234.45C337.49 234.45 345.38 232.53 352.64 230.61zM53.54 192.64V234.45H224.64V192.64zM309.54 320.64V277.54H53.54V320.64zM309.54 405.54V362.45H53.54V405.54zM309.54 405.54" />
      </SvgIcon>
    );
  })
);

QueueMusic.displayName = 'QueueMusic';

export { QueueMusic };
export type { IconComponentProps } from '../types';
