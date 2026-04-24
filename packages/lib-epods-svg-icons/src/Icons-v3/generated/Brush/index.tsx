/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Brush = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BrushIcon" ref={ref} {...props}>
        <path d="M452.50 412.95C460.4 404.84 460.4 390.97 452.50 383.08L261.57 191.93L202.48 251.03L393.41 441.96A21.33 21.33 0 0 0 423.28 441.96zM159.38 212.84C194.37 212.84 223.38 183.83 223.38 148.84C223.38 101.91 185.41 63.93 138.48 63.93A110.93 110.93 0 0 0 53.57 107.03C71.49 107.03 95.38 120.89 95.38 148.84C95.38 183.83 124.4 212.84 159.38 212.84M159.38 212.84" />
      </SvgIcon>
    );
  })
);

Brush.displayName = 'Brush';

export { Brush };
export type { IconComponentProps } from '../types';
