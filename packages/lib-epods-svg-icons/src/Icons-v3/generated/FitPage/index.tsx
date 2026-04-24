/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FitPage = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FitPageIcon" ref={ref} {...props}>
        <path d="M405.33 448H106.66A42.66 42.66 0 0 1 64 405.33V106.66C64 83.2 83.2 64 106.66 64H405.33A42.66 42.66 0 0 1 448 106.66V405.33A42.66 42.66 0 0 1 405.33 448M405.33 106.66H106.66V405.33H405.33zM298.66 384L331.52 351.14L290.34 310.61L310.4 290.34L351.14 331.52L384 298.66V384zM128 298.66L160.85 331.52L201.38 290.34L221.65 310.4L180.48 351.14L213.33 384H128zM213.33 128L180.48 160.85L221.65 201.38L201.6 221.65L160.85 180.48L128 213.33V128zM384 213.33L351.14 180.48L310.61 221.65L290.34 201.6L331.52 160.85L298.66 128H384zM384 213.33" />
      </SvgIcon>
    );
  })
);

FitPage.displayName = 'FitPage';

export { FitPage };
export type { IconComponentProps } from '../types';
