/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LocalPlay = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LocalPlayIcon" ref={ref} {...props}>
        <path d="M331.94 154.02L308.90 241.06L379.09 299.09L289.06 304L256.00 388.05L222.93 304L132.05 299.09L203.09 241.06L180.05 154.02L256.00 203.09zM427.09 256C427.09 232.96 446.08 212.90 468.90 212.90V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V212.90C66.98 212.90 84.90 232.96 84.90 256S66.13 299.09 43.09 299.09V384C43.09 407.04 62.08 427.09 84.90 427.09H427.09C449.92 427.09 468.90 407.04 468.90 384V299.09C446.08 299.09 427.09 279.04 427.09 256M427.09 256" />
      </SvgIcon>
    );
  })
);

LocalPlay.displayName = 'LocalPlay';

export { LocalPlay };
export type { IconComponentProps } from '../types';
