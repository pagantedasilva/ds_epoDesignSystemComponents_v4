/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AccountCircle = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountCircleIcon" ref={ref} {...props}>
        <path d="M256 101.97A155.73 155.73 0 0 1 384 171.09C382.93 212.90 298.02 237.01 256 237.01C212.90 237.01 129.06 212.90 128 170.88A155.73 155.73 0 0 1 256 101.97M256 404.90C221.01 404.90 192 375.89 192 340.90S221.01 276.90 256 276.90S320 305.92 320 340.90S290.98 404.90 256 404.90M256 468.90A212.48 212.48 0 0 0 468.90 255.99A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 255.99A212.48 212.48 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

AccountCircle.displayName = 'AccountCircle';

export { AccountCircle };
export type { IconComponentProps } from '../types';
