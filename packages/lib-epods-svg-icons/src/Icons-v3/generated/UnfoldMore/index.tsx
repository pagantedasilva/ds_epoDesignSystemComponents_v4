/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const UnfoldMore = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="UnfoldMoreIcon" ref={ref} {...props}>
        <path d="M256 123.94L324.05 192L353.92 162.13L256 64L157.86 162.13L188.16 192zM256 388.26L187.94 320L158.08 349.86L256 448L354.13 349.86L323.84 320zM256 388.26" />
      </SvgIcon>
    );
  })
);

UnfoldMore.displayName = 'UnfoldMore';

export { UnfoldMore };
export type { IconComponentProps } from '../types';
