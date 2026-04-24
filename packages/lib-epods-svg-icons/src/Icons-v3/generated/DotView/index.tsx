/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DotView = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DotViewIcon" ref={ref} {...props}>
        <path d="M341.33 256A85.33 85.33 0 1 0 170.66 256A85.33 85.33 0 0 0 341.33 256M341.33 256" />
      </SvgIcon>
    );
  })
);

DotView.displayName = 'DotView';

export { DotView };
export type { IconComponentProps } from '../types';
