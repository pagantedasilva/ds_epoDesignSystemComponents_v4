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
        <path d="M256 235.09L432 344.96L256 448L80 344.96zM468.90 340.90V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V340.90C43.09 355.84 50.98 370.98 62.93 378.02L256 491.09L449.06 378.02C461.01 370.98 468.90 356.05 468.90 340.90M468.90 340.90" />
      </SvgIcon>
    );
  })
);

Drafts.displayName = 'Drafts';

export { Drafts };
export type { IconComponentProps } from '../types';
