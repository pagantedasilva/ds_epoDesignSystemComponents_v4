/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Desk = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DeskIcon" ref={ref} {...props}>
        <path d="M64 394.66H448A21.33 21.33 0 0 0 448 352V117.33H405.33V160H320V117.33H277.33V352H106.66V117.33H64V352A21.33 21.33 0 0 0 64 394.66M341.33 298.66V288H384V298.66A10.66 10.66 0 0 1 373.33 309.33H352A10.66 10.66 0 0 1 341.33 298.66M341.33 213.33V202.66H384V213.33A10.66 10.66 0 0 1 373.33 224H352A10.66 10.66 0 0 1 341.33 213.33M341.33 213.33" />
      </SvgIcon>
    );
  })
);

Desk.displayName = 'Desk';

export { Desk };
export type { IconComponentProps } from '../types';
