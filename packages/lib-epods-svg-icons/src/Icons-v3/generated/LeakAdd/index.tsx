/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LeakAdd = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LeakAddIcon" ref={ref} {...props}>
        <path d="M299.09 64C299.09 147.2 365.01 212.90 448 212.90V171.09A106.66 106.66 0 0 1 340.90 64zM384 64C384 98.98 413.01 128 448 128V64zM212.90 64C212.90 193.06 318.93 299.09 448 299.09V256A192 192 0 0 1 256 64zM212.90 448C212.90 364.8 147.2 299.09 64 299.09V340.90A106.66 106.66 0 0 1 171.09 448zM299.09 448C299.09 318.93 193.92 212.90 64 212.90V256A192 192 0 0 1 256 448zM128 448C128 413.01 98.98 384 64 384V448zM128 448" />
      </SvgIcon>
    );
  })
);

LeakAdd.displayName = 'LeakAdd';

export { LeakAdd };
export type { IconComponentProps } from '../types';
