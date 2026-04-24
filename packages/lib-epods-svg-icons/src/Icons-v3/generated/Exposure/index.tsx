/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Exposure = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ExposureIcon" ref={ref} {...props}>
        <path d="M427.09 84.90V427.09L84.90 84.90zM107.09 404.90V363.09H235.09V404.90zM427.09 468.90C449.92 468.90 468.90 449.92 468.90 427.09V84.90C468.90 62.08 449.92 43.09 427.09 43.09H84.90A42.66 42.66 0 0 0 43.09 84.90V427.09C43.09 449.92 62.08 468.90 84.90 468.90zM320 148.90H276.90V192H320V235.09H363.09V192H404.90V148.90H363.09V107.09H320zM320 148.90" />
      </SvgIcon>
    );
  })
);

Exposure.displayName = 'Exposure';

export { Exposure };
export type { IconComponentProps } from '../types';
