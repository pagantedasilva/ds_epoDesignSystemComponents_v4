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
        <path d="M384 106.45V127.36C384 170.45 299.09 193.49 256 193.49S128 170.45 128 127.36V106.45zM256 362.45C221.01 362.45 192 333.44 192 298.45S221.01 234.45 256 234.45S320 263.46 320 298.45S290.98 362.45 256 362.45M404.90 426.45C427.94 426.45 448 406.4 448 383.36V85.54C448 62.50 427.94 42.45 404.90 42.45H107.09A43.30 43.30 0 0 0 64 85.54V383.36C64 406.4 83.2 426.45 107.09 426.45H128V469.54H171.09V426.45H340.90V469.54H384V426.45zM404.90 426.45" />
      </SvgIcon>
    );
  })
);

PermContactCalendar.displayName = 'PermContactCalendar';

export { PermContactCalendar };
export type { IconComponentProps } from '../types';
