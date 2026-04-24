/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Flip = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FlipIcon" ref={ref} {...props}>
        <path d="M404.90 64V107.09H448C448 84.05 427.94 64 404.90 64M404.90 235.09V276.90H448V235.09zM320 404.90V448H363.09V404.90zM404.90 148.90V192H448V148.90zM235.09 20.90V491.09H276.90V20.90zM404.90 448C427.94 448 448 427.94 448 404.90H404.90zM64 404.90C64 427.94 84.05 448 107.09 448H192V404.90H107.09V107.09H192V64H107.09A43.94 43.94 0 0 0 64 107.09zM404.90 320V363.09H448V320zM320 64V107.09H363.09V64zM320 64" />
      </SvgIcon>
    );
  })
);

Flip.displayName = 'Flip';

export { Flip };
export type { IconComponentProps } from '../types';
