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
        <path d="M209.92 48Q261.12 137.17 312.96 225.92L391.04 91.09A213.33 213.33 0 0 0 209.92 48M52.05 192H258.98L180.05 56.96A213.33 213.33 0 0 0 52.05 192.00M98.98 400.00L206.93 212.90H46.93A213.33 213.33 0 0 0 43.09 256C43.09 311.89 64 362.02 98.98 400M465.06 299.09Q469.33 278.18 468.90 256C468.90 199.89 448 149.97 413.01 112L311.04 288L305.06 299.09zM459.94 320H253.01L331.94 455.04A213.33 213.33 0 0 0 459.94 320M200.96 288L198.82 285.86L120.96 420.90A213.33 213.33 0 0 0 302.08 464zM200.96 288" />
      </SvgIcon>
    );
  })
);

Camera.displayName = 'Camera';

export { Camera };
export type { IconComponentProps } from '../types';
