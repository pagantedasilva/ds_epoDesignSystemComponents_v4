/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MarkunreadMailbox = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MarkunreadMailboxIcon" ref={ref} {...props}>
        <path d="M427.09 362.45C449.92 362.45 468.90 342.40 468.90 319.36V63.36C468.90 40.53 449.92 21.54 427.09 21.54H84.90A42.66 42.66 0 0 0 43.09 63.36V319.36C43.09 342.4 61.86 362.45 84.90 362.45H128V490.45H299.09V405.54H171.09V234.45H212.90V362.45zM427.09 362.45" />
      </SvgIcon>
    );
  })
);

MarkunreadMailbox.displayName = 'MarkunreadMailbox';

export { MarkunreadMailbox };
export type { IconComponentProps } from '../types';
