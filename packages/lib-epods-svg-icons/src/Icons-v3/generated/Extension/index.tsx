/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Extension = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ExtensionIcon" ref={ref} {...props}>
        <path d="M436.90 276.90A54.18 54.18 0 0 0 491.09 224A54.18 54.18 0 0 0 436.90 171.09H404.90V84.90C404.90 62.08 385.92 43.09 363.09 43.09H282.02V75.09C282.02 107.09 256 132.05 224 132.05A57.6 57.6 0 0 1 165.97 75.09V43.09H84.90A42.66 42.66 0 0 0 43.09 84.90V165.97H75.09C107.09 165.97 132.05 192 132.05 224S107.09 282.02 75.09 282.02H43.09V363.09C43.09 385.92 62.08 404.90 84.90 404.90H171.09V436.90A54.18 54.18 0 0 0 224 491.09A54.18 54.18 0 0 0 276.90 436.90V404.90H363.09C385.92 404.90 404.90 385.92 404.90 363.09V276.90zM436.90 276.90" />
      </SvgIcon>
    );
  })
);

Extension.displayName = 'Extension';

export { Extension };
export type { IconComponentProps } from '../types';
