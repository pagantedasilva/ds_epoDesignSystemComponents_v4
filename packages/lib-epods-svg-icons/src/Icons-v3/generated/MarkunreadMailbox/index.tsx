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
        <path d="M427.09 384C449.92 384 468.90 363.94 468.90 340.90V84.90C468.90 62.08 449.92 43.09 427.09 43.09H84.90A42.66 42.66 0 0 0 43.09 84.90V340.90C43.09 363.94 61.86 384 84.90 384H128V512H299.09V427.09H171.09V256H212.90V384zM427.09 384" />
      </SvgIcon>
    );
  })
);

MarkunreadMailbox.displayName = 'MarkunreadMailbox';

export { MarkunreadMailbox };
export type { IconComponentProps } from '../types';
