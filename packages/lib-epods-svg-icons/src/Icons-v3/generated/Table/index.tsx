/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Table = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TableIcon" ref={ref} {...props}>
        <path d="M64 64V448H448V64zM106.66 320H405.33V405.33H106.66zM220.16 213.33H291.84V277.33H220.16zM220.16 106.66H291.84V170.66H220.16zM106.66 213.33H177.49V277.33H106.66zM334.50 213.33H405.33V277.33H334.50zM106.66 106.66H177.49V170.66H106.66zM334.50 106.66H405.33V170.66H334.50zM334.50 106.66" />
      </SvgIcon>
    );
  })
);

Table.displayName = 'Table';

export { Table };
export type { IconComponentProps } from '../types';
