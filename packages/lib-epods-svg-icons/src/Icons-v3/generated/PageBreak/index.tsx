/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PageBreak = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PageBreakIcon" ref={ref} {...props}>
        <path d="M128 42.66Q110.50 42.66 97.92 55.25Q85.12 67.84 85.33 85.33V149.33H128V85.33H384V149.33H426.66V85.33Q426.66 67.62 414.08 55.25Q401.49 42.45 384 42.66zM85.33 277.33V426.66Q85.33 444.16 97.92 456.74Q110.50 469.54 128 469.33H298.66L426.66 341.33V277.33H384V320H277.33V426.66H128V277.33zM192 192V234.66H320V192zM362.66 192V234.66H490.66V192zM21.33 192V234.66H149.33V192zM21.33 192" />
      </SvgIcon>
    );
  })
);

PageBreak.displayName = 'PageBreak';

export { PageBreak };
export type { IconComponentProps } from '../types';
