/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FormatPaint = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FormatPaintIcon" ref={ref} {...props}>
        <path d="M384 427.09H448V256H276.90V64C276.90 52.05 267.94 43.09 256 43.09H212.90A20.48 20.48 0 0 0 192 64V299.09H404.90V384H384V363.09A21.33 21.33 0 0 0 363.09 340.90H107.09C94.93 340.90 84.90 350.93 84.90 363.09V448A21.33 21.33 0 0 0 107.09 468.90H363.09C375.04 468.90 384 459.94 384 448zM384 427.09" />
      </SvgIcon>
    );
  })
);

FormatPaint.displayName = 'FormatPaint';

export { FormatPaint };
export type { IconComponentProps } from '../types';
