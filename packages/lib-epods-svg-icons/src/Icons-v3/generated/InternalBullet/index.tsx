/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const InternalBullet = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="InternalBulletIcon" ref={ref} {...props}>
        <path d="M85.33 85.33H426.66V426.66H85.33zM42.66 469.33H469.33V42.66H42.66zM256 170.66A85.33 85.33 0 1 1 256 341.33A85.33 85.33 0 0 1 256 170.66M256 170.66" />
      </SvgIcon>
    );
  })
);

InternalBullet.displayName = 'InternalBullet';

export { InternalBullet };
export type { IconComponentProps } from '../types';
