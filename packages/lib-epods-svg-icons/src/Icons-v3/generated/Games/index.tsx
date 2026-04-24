/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Games = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="GamesIcon" ref={ref} {...props}>
        <path d="M352 320H468.90V192H352L288 256zM192 160L256 224L320 160V43.09H192zM160 320L224 256L160 192H43.09V320zM320 352L256 288L192 352V468.90H320zM320 352" />
      </SvgIcon>
    );
  })
);

Games.displayName = 'Games';

export { Games };
export type { IconComponentProps } from '../types';
