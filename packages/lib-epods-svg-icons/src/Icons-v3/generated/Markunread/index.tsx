/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Markunread = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MarkunreadIcon" ref={ref} {...props}>
        <path d="M427.09 340.90V384L256.00 276.90L84.90 384V340.90L256.00 235.09zM427.09 427.09C449.92 427.09 468.90 407.04 468.90 384V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V384C43.09 407.04 62.08 427.09 84.90 427.09zM427.09 427.09" />
      </SvgIcon>
    );
  })
);

Markunread.displayName = 'Markunread';

export { Markunread };
export type { IconComponentProps } from '../types';
