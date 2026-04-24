/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArrowDraw = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArrowDrawIcon" ref={ref} {...props}>
        <path d="M283.30 443.73L444.58 444.58L443.52 283.52L378.66 348.37L97.70 67.41L67.41 97.70L348.37 378.66zM283.30 443.73" />
      </SvgIcon>
    );
  })
);

ArrowDraw.displayName = 'ArrowDraw';

export { ArrowDraw };
export type { IconComponentProps } from '../types';
