/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Import = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ImportIcon" ref={ref} {...props}>
        <path d="M320 256L234.66 341.33V277.33H64V234.66H234.66V170.66zM448 128V384A42.66 42.66 0 0 1 405.33 426.66H149.33A42.66 42.66 0 0 1 106.66 384V320H149.33V384H405.33V128H149.33V192H106.66V128A42.66 42.66 0 0 1 149.33 85.33H405.33A42.66 42.66 0 0 1 448 128M448 128" />
      </SvgIcon>
    );
  })
);

Import.displayName = 'Import';

export { Import };
export type { IconComponentProps } from '../types';
