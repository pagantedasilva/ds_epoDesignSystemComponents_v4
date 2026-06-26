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
        <path d="M256 320C290.98 320 320 290.98 320 256S290.98 192 256 192S192 221.01 192 256S221.01 320 256 320M256 148.90A107.09 107.09 0 1 1 255.78 363.30A107.09 107.09 0 0 1 256 148.90M256 416C363.09 416 453.97 349.86 491.09 256A252.37 252.37 0 0 0 20.90 256C58.02 349.86 148.90 416 256 416M256 416" />
      </SvgIcon>
    );
  })
);

Visibility.displayName = 'Visibility';

export { Visibility };
export type { IconComponentProps } from '../types';
