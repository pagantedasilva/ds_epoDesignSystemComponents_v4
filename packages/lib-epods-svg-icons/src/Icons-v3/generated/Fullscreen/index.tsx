/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Fullscreen = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FullscreenIcon" ref={ref} {...props}>
        <path d="M299.09 404.90H404.90V299.09H363.09V363.09H299.09zM363.09 148.90V212.90H404.90V107.09H299.09V148.90zM107.09 299.09V404.90H212.90V363.09H148.90V299.09zM148.90 212.90V148.90H212.90V107.09H107.09V212.90zM148.90 212.90" />
      </SvgIcon>
    );
  })
);

Fullscreen.displayName = 'Fullscreen';

export { Fullscreen };
export type { IconComponentProps } from '../types';
