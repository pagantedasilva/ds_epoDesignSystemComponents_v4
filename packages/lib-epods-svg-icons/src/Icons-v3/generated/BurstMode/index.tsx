/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const BurstMode = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BurstModeIcon" ref={ref} {...props}>
        <path d="M235.09 148.90H448L379.94 238.93L325.97 171.09L288 216.96zM468.90 404.90A21.33 21.33 0 0 0 491.09 384V128A21.33 21.33 0 0 0 468.90 107.09H212.90A20.48 20.48 0 0 0 192 128V384C192 395.94 200.96 404.90 212.90 404.90zM107.09 404.90H148.90V107.09H107.09zM20.90 404.90H64V107.09H20.90zM20.90 404.90" />
      </SvgIcon>
    );
  })
);

BurstMode.displayName = 'BurstMode';

export { BurstMode };
export type { IconComponentProps } from '../types';
