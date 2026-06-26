/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MicOff = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MicOffIcon" ref={ref} {...props}>
        <path d="M91.09 448L448 91.09L420.90 64L331.94 152.96A149.33 149.33 0 0 0 276.90 133.97V64H235.09V133.97A148.05 148.05 0 0 0 107.09 276.90H142.93C142.93 212.90 196.90 168.96 256 168.96C273.06 168.96 290.13 173.01 305.06 180.05L270.08 215.04Q263.68 213.12 256 212.90C221.01 212.90 192 241.92 192 276.90V292.90L64 420.90zM320 273.92L192 401.06V404.90C192 439.89 221.01 468.90 256 468.90S320 439.89 320 404.90zM404.90 276.90C404.90 251.94 398.08 227.84 385.92 206.93L360.10 234.02Q369.06 253.22 369.06 276.90zM404.90 276.90" />
      </SvgIcon>
    );
  })
);

MicOff.displayName = 'MicOff';

export { MicOff };
export type { IconComponentProps } from '../types';
