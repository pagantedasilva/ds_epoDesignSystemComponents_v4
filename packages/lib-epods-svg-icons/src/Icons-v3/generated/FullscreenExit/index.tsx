/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FullscreenExit = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FullscreenExitIcon" ref={ref} {...props}>
        <path d="M340.90 340.90H404.90V299.09H299.09V404.90H340.90zM299.09 107.09V212.90H404.90V171.09H340.90V107.09zM171.09 340.90V404.90H212.90V299.09H107.09V340.90zM107.09 171.09V212.90H212.90V107.09H171.09V171.09zM107.09 171.09" />
      </SvgIcon>
    );
  })
);

FullscreenExit.displayName = 'FullscreenExit';

export { FullscreenExit };
export type { IconComponentProps } from '../types';
