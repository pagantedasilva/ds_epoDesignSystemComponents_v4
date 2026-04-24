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
        <path d="M256 48.10A42.66 42.66 0 0 0 212.90 89.92H298.02C298.02 65.17 279.46 48.10 256 48.10M384 281.92V176.10L427.09 133.01V112.10H84.90V133.01L128 176.10V281.92C128 348.05 162.98 402.02 224 416.96V431.89C224 450.02 238.08 463.89 256 463.89S288 450.02 288 431.89V416.96C349.01 402.02 384 346.98 384 281.92M426.02 293.01A179.2 179.2 0 0 1 350.93 429.97L380.8 459.84A221.86 221.86 0 0 0 468.90 293.01zM161.92 429.97A177.06 177.06 0 0 1 85.97 293.01H43.09C46.08 361.06 80 421.01 130.98 460.05zM161.92 429.97" />
      </SvgIcon>
    );
  })
);

NotificationsActive.displayName = 'NotificationsActive';

export { NotificationsActive };
export type { IconComponentProps } from '../types';
