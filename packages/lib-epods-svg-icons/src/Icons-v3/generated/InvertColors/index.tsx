/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const InvertColors = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="InvertColorsIcon" ref={ref} {...props}>
        <path d="M256 91.90V401.24L165.97 310.78A128 128 0 0 1 128 220.12C128 151.21 187.09 92.12 256 92.12M376.96 341.29A169.6 169.6 0 0 0 376.96 100.22A170.66 170.66 0 0 0 135.04 100.22A169.6 169.6 0 0 0 135.04 341.29L256 462.04zM376.96 341.29" />
      </SvgIcon>
    );
  })
);

InvertColors.displayName = 'InvertColors';

export { InvertColors };
export type { IconComponentProps } from '../types';
