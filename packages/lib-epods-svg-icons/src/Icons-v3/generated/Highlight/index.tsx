/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Highlight = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="HighlightIcon" ref={ref} {...props}>
        <path d="M362.02 372.05L406.82 416.85L436.90 386.98L392.10 340.90zM75.09 386.98L104.96 416.85L149.97 372.05L120.10 340.90zM235.09 468.90H276.90V404.90H235.09zM128 212.90V320H384V212.90L320 148.90V43.09H192V148.90zM128 212.90" />
      </SvgIcon>
    );
  })
);

Highlight.displayName = 'Highlight';

export { Highlight };
export type { IconComponentProps } from '../types';
