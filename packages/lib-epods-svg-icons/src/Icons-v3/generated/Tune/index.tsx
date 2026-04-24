/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Tune = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TuneIcon" ref={ref} {...props}>
        <path d="M320 320V448H363.09V404.90H448V363.09H363.09V320zM448 235.09H235.09V276.90H448zM148.90 320H192V192H148.90V235.09H64V276.90H148.90zM276.90 64H235.09V192H276.90V148.90H448V107.09H276.90zM64 404.90H276.90V363.09H64zM64 148.90H192V107.09H64zM64 148.90" />
      </SvgIcon>
    );
  })
);

Tune.displayName = 'Tune';

export { Tune };
export type { IconComponentProps } from '../types';
