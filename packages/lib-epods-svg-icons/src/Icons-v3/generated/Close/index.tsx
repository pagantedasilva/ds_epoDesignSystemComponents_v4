/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Close = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CloseIcon" ref={ref} {...props}>
        <path d="M404.90 375.04L286.08 256L404.90 136.96L375.04 107.09L256 225.92L136.96 107.09L107.09 136.96L225.92 256L107.09 375.04L136.96 404.90L256 286.08L375.04 404.90zM404.90 375.04" />
      </SvgIcon>
    );
  })
);

Close.displayName = 'Close';

export { Close };
export type { IconComponentProps } from '../types';
