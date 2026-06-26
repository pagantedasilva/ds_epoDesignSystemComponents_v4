/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Airplay = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AirplayIcon" ref={ref} {...props}>
        <path d="M448 448C471.04 448 491.09 427.94 491.09 404.90V148.90C491.09 126.08 471.04 107.09 448 107.09H363.09V148.90H448V404.90H64V148.90H148.90V107.09H64A42.66 42.66 0 0 0 20.90 148.90V404.90C20.90 427.94 40.96 448 64 448zM128 43.09L256 171.09L384 43.09zM128 43.09" />
      </SvgIcon>
    );
  })
);

Airplay.displayName = 'Airplay';

export { Airplay };
export type { IconComponentProps } from '../types';
