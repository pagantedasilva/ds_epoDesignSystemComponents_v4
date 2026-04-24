/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Report = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ReportIcon" ref={ref} {...props}>
        <path d="M276.90 235.09V363.09H235.09V235.09zM256 142.93C270.93 142.93 283.94 155.94 283.94 171.09C283.94 186.02 271.14 197.97 256 197.97C241.06 197.97 228.05 186.02 228.05 171.09S240.85 142.93 256 142.93M336 448L448 336V176L336 64H176L64 176V336L176 448zM336 448" />
      </SvgIcon>
    );
  })
);

Report.displayName = 'Report';

export { Report };
export type { IconComponentProps } from '../types';
