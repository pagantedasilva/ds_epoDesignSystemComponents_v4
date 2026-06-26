/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Phonelink = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PhonelinkIcon" ref={ref} {...props}>
        <path d="M468.90 148.90V299.09H384V148.90zM491.09 340.90C503.04 340.90 512 331.94 512 320V107.09A21.33 21.33 0 0 0 491.09 84.90H363.09C350.93 84.90 340.90 94.93 340.90 107.09V320A21.33 21.33 0 0 0 363.09 340.90zM84.90 384V148.90H299.09V84.90H0V148.90H43.09V384C43.09 407.04 62.08 427.09 84.90 427.09H468.90V384zM84.90 384" />
      </SvgIcon>
    );
  })
);

Phonelink.displayName = 'Phonelink';

export { Phonelink };
export type { IconComponentProps } from '../types';
