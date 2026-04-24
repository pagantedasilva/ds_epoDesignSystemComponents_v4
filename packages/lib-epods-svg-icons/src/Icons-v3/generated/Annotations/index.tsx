/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Annotations = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AnnotationsIcon" ref={ref} {...props}>
        <path d="M431.96 338.93L467.59 381.39Q473.14 387.79 472.50 396.75A21.33 21.33 0 0 1 465.03 411.68L410.63 456.91A21.33 21.33 0 0 1 394.84 461.81A21.33 21.33 0 0 1 380.55 454.35L344.92 411.89zM324.23 387.15L108.55 130.08L115.59 50.08L195.59 57.12L411.06 313.97zM39.43 402.08H288.39L252.55 359.41H39.43zM145.24 231.41H39.43V188.75H109.40zM39.43 316.75H216.71L180.87 274.08H39.43zM39.43 316.75" />
      </SvgIcon>
    );
  })
);

Annotations.displayName = 'Annotations';

export { Annotations };
export type { IconComponentProps } from '../types';
