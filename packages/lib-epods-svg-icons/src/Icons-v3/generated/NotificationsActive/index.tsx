/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const NotificationsActive = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NotificationsActiveIcon" ref={ref} {...props}>
        <path d="M256 43.09A42.66 42.66 0 0 0 212.90 84.90H298.02C298.02 60.16 279.46 43.09 256 43.09M384 276.90V171.09L427.09 128V107.09H84.90V128L128 171.09V276.90C128 343.04 162.98 397.01 224 411.94V426.88C224 445.01 238.08 458.88 256 458.88S288 445.01 288 426.88V411.94C349.01 397.01 384 341.97 384 276.90M426.02 288A179.2 179.2 0 0 1 350.93 424.96L380.8 454.82A221.86 221.86 0 0 0 468.90 288zM161.92 424.96A177.06 177.06 0 0 1 85.97 288H43.09C46.08 356.05 80 416 130.98 455.04zM161.92 424.96" />
      </SvgIcon>
    );
  })
);

NotificationsActive.displayName = 'NotificationsActive';

export { NotificationsActive };
export type { IconComponentProps } from '../types';
