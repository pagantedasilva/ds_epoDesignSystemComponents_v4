/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Pointer = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PointerIcon" ref={ref} {...props}>
        <path d="M208.21 121.17L264.96 177.92L357.76 85.33L426.66 154.24L334.08 247.04L390.82 303.78L85.33 426.66zM208.21 121.17" />
      </SvgIcon>
    );
  })
);

Pointer.displayName = 'Pointer';

export { Pointer };
export type { IconComponentProps } from '../types';
