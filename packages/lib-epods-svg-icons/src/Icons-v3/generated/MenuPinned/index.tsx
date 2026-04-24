/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MenuPinned = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MenuPinnedIcon" ref={ref} {...props}>
        <path d="M256 426.24V256L298.66 213.33V170.66H187.73V42.66H153.6V170.66H42.66V213.33L85.33 256V426.24H64V469.33H277.33V426.24zM469.33 451.84H324.26V408.74H469.33zM298.66 344.74V302.72H469.33V344.74zM324.26 213.33V195.84H469.33V238.72H314.66zM324.26 213.33" />
      </SvgIcon>
    );
  })
);

MenuPinned.displayName = 'MenuPinned';

export { MenuPinned };
export type { IconComponentProps } from '../types';
