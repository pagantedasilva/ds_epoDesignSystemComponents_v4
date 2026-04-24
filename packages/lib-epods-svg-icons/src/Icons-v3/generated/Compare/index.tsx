/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Compare = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CompareIcon" ref={ref} {...props}>
        <path d="M404.90 448C427.94 448 448 427.94 448 404.90V107.09C448 84.05 427.94 64 404.90 64H299.09V256L404.90 128V404.90H299.09V448zM212.90 128V256L107.09 128zM212.90 448V491.09H256V20.90H212.90V64H107.09A43.94 43.94 0 0 0 64 107.09V404.90C64 427.94 84.05 448 107.09 448zM212.90 448" />
      </SvgIcon>
    );
  })
);

Compare.displayName = 'Compare';

export { Compare };
export type { IconComponentProps } from '../types';
