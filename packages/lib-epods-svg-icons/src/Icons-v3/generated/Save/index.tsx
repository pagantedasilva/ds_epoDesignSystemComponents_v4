/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Save = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SaveIcon" ref={ref} {...props}>
        <path d="M320 320V404.90H107.09V320zM256 107.09C290.98 107.09 320 136.10 320 171.09S290.98 235.09 256 235.09S192 206.08 192 171.09S221.01 107.09 256 107.09M363.09 448L448 363.09V107.09C448 84.05 427.94 64 404.90 64H107.09A43.30 43.30 0 0 0 64 107.09V404.90C64 427.94 83.2 448 107.09 448zM363.09 448" />
      </SvgIcon>
    );
  })
);

Save.displayName = 'Save';

export { Save };
export type { IconComponentProps } from '../types';
