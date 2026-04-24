/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Memory = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MemoryIcon" ref={ref} {...props}>
        <path d="M363.09 148.90V363.09H148.90V148.90zM448 276.90H404.90V235.09H448V192H404.90V148.90C404.90 126.08 385.92 107.09 363.09 107.09H320V64H276.90V107.09H235.09V64H192V107.09H148.90A42.66 42.66 0 0 0 107.09 148.90V192H64V235.09H107.09V276.90H64V320H107.09V363.09C107.09 385.92 126.08 404.90 148.90 404.90H192V448H235.09V404.90H276.90V448H320V404.90H363.09C385.92 404.90 404.90 385.92 404.90 363.09V320H448zM276.90 235.09V276.90H235.09V235.09zM320 320V192H192V320zM320 320" />
      </SvgIcon>
    );
  })
);

Memory.displayName = 'Memory';

export { Memory };
export type { IconComponentProps } from '../types';
