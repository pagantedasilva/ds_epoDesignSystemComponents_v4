/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PermContactCalendar = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PermContactCalendarIcon" ref={ref} {...props}>
        <path d="M384 106.66V127.57C384 170.66 299.09 193.70 256 193.70S128 170.66 128 127.57V106.66zM256 362.66C221.01 362.66 192 333.65 192 298.66S221.01 234.66 256 234.66S320 263.68 320 298.66S290.98 362.66 256 362.66M404.90 426.66C427.94 426.66 448 406.61 448 383.57V85.76C448 62.72 427.94 42.66 404.90 42.66H107.09A43.30 43.30 0 0 0 64 85.76V383.57C64 406.61 83.2 426.66 107.09 426.66H128V469.76H171.09V426.66H340.90V469.76H384V426.66zM404.90 426.66" />
      </SvgIcon>
    );
  })
);

PermContactCalendar.displayName = 'PermContactCalendar';

export { PermContactCalendar };
export type { IconComponentProps } from '../types';
