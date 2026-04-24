/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MenuOpen = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MenuOpenIcon" ref={ref} {...props}>
        <path d="M64 332.8L94.08 362.66L200.96 256L94.08 149.33L64 179.20L139.94 256zM448 128H170.66V170.66H448zM448 277.33V234.66H234.66V277.33zM448 384V341.33H170.66V384zM448 384" />
      </SvgIcon>
    );
  })
);

MenuOpen.displayName = 'MenuOpen';

export { MenuOpen };
export type { IconComponentProps } from '../types';
