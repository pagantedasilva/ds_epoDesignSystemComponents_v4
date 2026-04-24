/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Laptop = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LaptopIcon" ref={ref} {...props}>
        <path d="M84.90 384V171.09H427.09V384zM427.09 128H512V84.90H0V128H84.90A42.66 42.66 0 0 0 43.09 171.09V384C43.09 407.04 62.08 427.09 84.90 427.09H427.09C449.92 427.09 468.90 407.04 468.90 384V171.09C468.90 148.05 449.92 128 427.09 128M427.09 128" />
      </SvgIcon>
    );
  })
);

Laptop.displayName = 'Laptop';

export { Laptop };
export type { IconComponentProps } from '../types';
