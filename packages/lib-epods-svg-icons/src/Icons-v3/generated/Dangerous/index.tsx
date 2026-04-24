/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Dangerous = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DangerousIcon" ref={ref} {...props}>
        <path d="M335.57 448H176.42L64 335.57V176.42L176.42 64H335.57L448 176.42V335.57zM362.66 176.21L335.78 149.33L256 229.12L176.21 149.33L149.33 176.21L229.12 256L149.33 335.78L176.21 362.66L256 282.88L335.78 362.66L362.66 335.78L282.88 256zM362.66 176.21" />
      </SvgIcon>
    );
  })
);

Dangerous.displayName = 'Dangerous';

export { Dangerous };
export type { IconComponentProps } from '../types';
