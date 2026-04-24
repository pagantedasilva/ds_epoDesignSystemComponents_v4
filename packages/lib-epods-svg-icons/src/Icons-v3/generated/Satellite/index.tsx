/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Satellite = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SatelliteIcon" ref={ref} {...props}>
        <path d="M107.09 128H404.90L308.90 256L235.09 160L180.90 224zM107.09 256A149.33 149.33 0 0 1 256 405.97H212.90C212.90 347.09 165.97 299.09 107.09 299.09zM107.09 405.97V340.90C142.08 340.90 171.09 370.98 171.09 405.97zM404.90 448C427.94 448 448 427.94 448 404.90V107.09C448 84.05 427.94 64 404.90 64H107.09A43.94 43.94 0 0 0 64 107.09V404.90C64 427.94 84.05 448 107.09 448zM404.90 448" />
      </SvgIcon>
    );
  })
);

Satellite.displayName = 'Satellite';

export { Satellite };
export type { IconComponentProps } from '../types';
