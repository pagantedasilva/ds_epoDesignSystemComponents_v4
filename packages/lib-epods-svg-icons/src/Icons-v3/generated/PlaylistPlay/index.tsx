/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PlaylistPlay = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PlaylistPlayIcon" ref={ref} {...props}>
        <path d="M363.09 235.09L468.90 171.09L363.09 107.09zM43.09 192V235.09H320V192zM404.90 404.90V363.09H43.09V404.90zM404.90 320V276.90H43.09V320zM404.90 320" />
      </SvgIcon>
    );
  })
);

PlaylistPlay.displayName = 'PlaylistPlay';

export { PlaylistPlay };
export type { IconComponentProps } from '../types';
