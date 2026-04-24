/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Drafts = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DraftsIcon" ref={ref} {...props}>
        <path d="M256.00 203.09L432.00 312.96L256.00 416L80.00 312.96zM468.90 308.90V96C468.90 72.96 449.92 52.90 427.09 52.90H84.90A42.66 42.66 0 0 0 43.09 96V308.90C43.09 323.84 50.98 338.98 62.93 346.02L256.00 459.09L449.06 346.02C461.01 338.98 468.90 324.05 468.90 308.90M468.90 308.90" />
      </SvgIcon>
    );
  })
);

Drafts.displayName = 'Drafts';

export { Drafts };
export type { IconComponentProps } from '../types';
