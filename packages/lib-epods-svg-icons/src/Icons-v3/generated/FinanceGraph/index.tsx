/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FinanceGraph = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FinanceGraphIcon" ref={ref} {...props}>
        <path d="M117.33 170.66L53.33 107.94V288H117.33zM224 209.92L190.50 238.50L160 210.34V373.33H224zM330.66 245.33L266.66 181.33V458.66H330.66zM390.4 249.6L352 288H458.66V181.33L420.48 219.52L266.66 66.98L192.64 131.41L112 53.33H53.33L191.36 188.58L266.66 125.01zM390.4 249.6" />
      </SvgIcon>
    );
  })
);

FinanceGraph.displayName = 'FinanceGraph';

export { FinanceGraph };
export type { IconComponentProps } from '../types';
