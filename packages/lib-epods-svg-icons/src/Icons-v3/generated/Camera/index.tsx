/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Camera = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CameraIcon" ref={ref} {...props}>
        <path d="M209.90 48Q261.10 137.17 312.94 225.92L391.02 91.09A213.33 213.33 0 0 0 209.90 48M52.04 192H258.97L180.04 56.96A213.33 213.33 0 0 0 52.04 192M98.97 400L206.92 212.90H46.92A213.33 213.33 0 0 0 43.08 256C43.08 311.89 63.98 362.02 98.97 400M465.05 299.09Q469.32 278.18 468.89 256C468.89 199.89 447.98 149.97 413.00 112L311.02 288L305.05 299.09zM459.93 320H253.00L331.93 455.04A213.33 213.33 0 0 0 459.93 320M200.94 288L198.81 285.86L120.94 420.90A213.33 213.33 0 0 0 302.06 464zM200.94 288" />
      </SvgIcon>
    );
  })
);

Camera.displayName = 'Camera';

export { Camera };
export type { IconComponentProps } from '../types';
