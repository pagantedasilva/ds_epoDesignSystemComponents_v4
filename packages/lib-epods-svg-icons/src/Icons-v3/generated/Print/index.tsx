/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Print = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PrintIcon" ref={ref} {...props}>
        <path d="M384 448V363.09H128V448zM404.90 256A21.33 21.33 0 0 1 427.09 276.90C427.09 289.06 417.06 299.09 404.90 299.09A21.33 21.33 0 0 1 384 276.90C384 264.96 392.96 256 404.90 256M340.90 107.09V212.90H171.09V107.09zM404.90 340.90C439.89 340.90 468.90 311.89 468.90 276.90V148.90H384V64H128V148.90H43.09V276.90C43.09 311.89 72.10 340.90 107.09 340.90zM404.90 340.90" />
      </SvgIcon>
    );
  })
);

Print.displayName = 'Print';

export { Print };
export type { IconComponentProps } from '../types';
