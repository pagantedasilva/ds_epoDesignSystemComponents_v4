/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Braille = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BrailleIcon" ref={ref} {...props}>
        <path d="M149.33 341.33A21.33 21.33 0 0 0 192 341.33V245.97L217.81 243.20L323.20 196.48C334.29 191.36 341.33 180.05 341.33 167.68V74.66A33.06 33.06 0 0 0 309.33 42.66H170.66Q158.08 42.66 149.33 51.84L44.8 141.44L60.58 157.86A21.33 21.33 0 0 0 76.37 164.69H81.06L149.33 128zM416 469.33A32 32 0 1 1 416 405.33A32 32 0 0 1 416 469.33M416 362.66A32 32 0 1 1 416 298.66A32 32 0 0 1 416 362.66M309.33 362.66A32 32 0 1 1 309.33 298.66A32 32 0 0 1 309.33 362.66M416 256A32 32 0 1 1 416 192A32 32 0 0 1 416 256M416 256" />
      </SvgIcon>
    );
  })
);

Braille.displayName = 'Braille';

export { Braille };
export type { IconComponentProps } from '../types';
