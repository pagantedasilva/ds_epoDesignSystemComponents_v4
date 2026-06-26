/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PlayArrow = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PlayArrowIcon" ref={ref} {...props}>
        <path d="M171.09 404.90L404.90 256L171.09 107.09zM171.09 404.90" />
      </SvgIcon>
    );
  })
);

PlayArrow.displayName = 'PlayArrow';

export { PlayArrow };
export type { IconComponentProps } from '../types';
