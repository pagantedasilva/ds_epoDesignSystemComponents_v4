/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MenuClose = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MenuCloseIcon" ref={ref} {...props}>
        <path d="M448 179.20L417.92 149.33L311.04 256L417.92 362.66L448 332.8L372.05 256zM64 384H341.33V341.33H64zM64 234.66V277.33H277.33V234.66zM64 128V170.66H341.33V128zM64 128" />
      </SvgIcon>
    );
  })
);

MenuClose.displayName = 'MenuClose';

export { MenuClose };
export type { IconComponentProps } from '../types';
