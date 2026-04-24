/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FindInPage = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FindInPageIcon" ref={ref} {...props}>
        <path d="M192 235.09C192 270.08 221.01 299.09 256 299.09S320 270.08 320 235.09S290.98 171.09 256 171.09S192 200.10 192 235.09M427.09 94.08L344.95 176.00A106.24 106.24 0 0 1 256 340.90A106.24 106.24 0 1 1 256 128.00C277.97 128.00 298.02 135.04 315.09 145.92L408.96 50.98Q398.72 43.30 384 43.09H128A42.66 42.66 0 0 0 84.90 84.90L85.97 427.09C85.97 449.92 105.17 468.90 128 468.90H299.09L427.09 340.90zM427.09 94.08" />
      </SvgIcon>
    );
  })
);

FindInPage.displayName = 'FindInPage';

export { FindInPage };
export type { IconComponentProps } from '../types';
