/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Visibility = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VisibilityIcon" ref={ref} {...props}>
        <path d="M256 320.29C290.98 320.29 320 291.28 320 256.29S290.98 192.29 256 192.29S192 221.31 192 256.29S221.01 320.29 256 320.29M256 149.20A107.09 107.09 0 1 1 255.78 363.60A107.09 107.09 0 0 1 256 149.20M256 416.29C363.09 416.29 453.97 350.16 491.09 256.29A252.37 252.37 0 0 0 20.90 256.29C58.02 350.16 148.90 416.29 256 416.29M256 416.29" />
      </SvgIcon>
    );
  })
);

Visibility.displayName = 'Visibility';

export { Visibility };
export type { IconComponentProps } from '../types';
