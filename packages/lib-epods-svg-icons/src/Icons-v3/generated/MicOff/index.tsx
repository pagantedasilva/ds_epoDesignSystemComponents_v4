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
        <path d="M91.09 437.54L448 80.64L420.90 53.54L331.94 142.50A149.33 149.33 0 0 0 276.90 123.52V53.54H235.09V123.52A148.05 148.05 0 0 0 107.09 266.45H142.93C142.93 202.45 196.90 158.50 256 158.50C273.06 158.50 290.13 162.56 305.06 169.60L270.08 204.58Q263.68 202.66 256 202.45C221.01 202.45 192 231.46 192 266.45V282.45L64 410.45zM320 263.46L192 390.61V394.45C192 429.44 221.01 458.45 256 458.45S320 429.44 320 394.45zM404.90 266.45C404.90 241.49 398.08 217.38 385.92 196.48L360.10 223.57Q369.06 242.77 369.06 266.45zM404.90 266.45" />
      </SvgIcon>
    );
  })
);

MicOff.displayName = 'MicOff';

export { MicOff };
export type { IconComponentProps } from '../types';
