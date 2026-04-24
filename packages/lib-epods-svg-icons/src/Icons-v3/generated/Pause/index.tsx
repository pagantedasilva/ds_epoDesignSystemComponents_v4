/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Pause = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PauseIcon" ref={ref} {...props}>
        <path d="M299.09 404.90H384V107.09H299.09zM128 107.09V404.90H212.90V107.09zM128 107.09" />
      </SvgIcon>
    );
  })
);

Pause.displayName = 'Pause';

export { Pause };
export type { IconComponentProps } from '../types';
