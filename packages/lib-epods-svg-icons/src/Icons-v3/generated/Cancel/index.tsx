/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Cancel = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CancelIcon" ref={ref} {...props}>
        <path d="M363.09 179.20L285.86 256L362.66 332.8L332.8 363.09L256 285.86L179.2 362.66L148.90 332.8L226.13 256L149.33 179.20L179.2 148.90L256 226.13L332.8 149.33zM256 468.69A212.48 212.48 0 0 0 468.90 256A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 256A212.48 212.48 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

Cancel.displayName = 'Cancel';

export { Cancel };
export type { IconComponentProps } from '../types';
