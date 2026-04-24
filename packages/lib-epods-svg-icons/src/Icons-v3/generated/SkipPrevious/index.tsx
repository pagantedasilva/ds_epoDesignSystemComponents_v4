/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SkipPrevious = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SkipPreviousIcon" ref={ref} {...props}>
        <path d="M203.09 256L384 384V128zM128 384H171.09V128H128zM128 384" />
      </SvgIcon>
    );
  })
);

SkipPrevious.displayName = 'SkipPrevious';

export { SkipPrevious };
export type { IconComponentProps } from '../types';
