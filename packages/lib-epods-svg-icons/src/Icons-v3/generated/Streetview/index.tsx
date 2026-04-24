/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Streetview = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="StreetviewIcon" ref={ref} {...props}>
        <path d="M223.25 362.45C223.25 324.47 239.25 289.49 264.42 264.31L55.35 55.25A42.66 42.66 0 0 0 42.34 85.54V383.35C42.34 406.39 62.39 426.45 85.43 426.45H239.25A140.8 140.8 0 0 1 223.25 362.45M255.25 362.45A107.09 107.09 0 1 0 469.65 362.23A107.09 107.09 0 0 0 255.25 362.45M246.29 184.53A194.13 194.13 0 0 0 426.34 212.26V85.54C426.34 62.50 406.29 42.45 383.25 42.45H234.34V159.35C234.34 169.38 239.25 178.55 246.29 184.53M246.29 184.53" />
      </SvgIcon>
    );
  })
);

Streetview.displayName = 'Streetview';

export { Streetview };
export type { IconComponentProps } from '../types';
