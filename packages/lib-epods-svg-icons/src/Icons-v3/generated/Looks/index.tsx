/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Looks = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LooksIcon" ref={ref} {...props}>
        <path d="M256 384C385.06 384 491.09 277.97 491.09 148.90H448A192 192 0 0 1 64 148.90H20.90C20.90 277.97 126.93 384 256 384M256 299.09A150.18 150.18 0 0 0 404.90 148.90H363.09A107.09 107.09 0 0 1 148.90 148.90H107.09A150.18 150.18 0 0 0 256 299.09M256 299.09" />
      </SvgIcon>
    );
  })
);

Looks.displayName = 'Looks';

export { Looks };
export type { IconComponentProps } from '../types';
