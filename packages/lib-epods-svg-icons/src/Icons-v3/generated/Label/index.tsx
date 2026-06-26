/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Label = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LabelIcon" ref={ref} {...props}>
        <path d="M376.10 386.98L468.90 256L375.89 125.01C368 113.92 354.98 107.09 340.90 107.09H107.09A42.66 42.66 0 0 0 64 148.90V363.09C64 385.92 84.05 404.90 107.09 404.90H340.90C354.98 404.90 368 398.08 375.89 386.98M375.89 386.98" />
      </SvgIcon>
    );
  })
);

Label.displayName = 'Label';

export { Label };
export type { IconComponentProps } from '../types';
