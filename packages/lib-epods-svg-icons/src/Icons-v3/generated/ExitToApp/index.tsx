/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ExitToApp = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ExitToAppIcon" ref={ref} {...props}>
        <path d="M404.90 448C427.94 448 448 427.94 448 404.90V107.09C448 84.05 427.94 64 404.90 64H107.09A43.30 43.30 0 0 0 64 107.09V192H107.09V107.09H404.90V404.90H107.09V320H64V404.90C64 427.94 83.2 448 107.09 448zM215.04 179.20L270.08 235.09H64V276.90H270.08L215.04 333.01L244.90 362.88L352 256L244.90 148.90zM215.04 179.20" />
      </SvgIcon>
    );
  })
);

ExitToApp.displayName = 'ExitToApp';

export { ExitToApp };
export type { IconComponentProps } from '../types';
