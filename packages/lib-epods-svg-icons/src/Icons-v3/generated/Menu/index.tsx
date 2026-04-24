/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Menu = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MenuIcon" ref={ref} {...props}>
        <path d="M64 384H448V340.90H64zM64 235.09V276.90H448V235.09zM64 128V171.09H448V128zM64 128" />
      </SvgIcon>
    );
  })
);

Menu.displayName = 'Menu';

export { Menu };
export type { IconComponentProps } from '../types';
