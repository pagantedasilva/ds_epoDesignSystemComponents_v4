/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Annotations = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AnnotationsIcon" ref={ref} {...props}>
        <path d="M435.2 342.18L470.82 384.64Q476.37 391.04 475.73 400A21.33 21.33 0 0 1 468.26 414.93L413.86 460.16A21.33 21.33 0 0 1 398.08 465.06A21.33 21.33 0 0 1 383.78 457.6L348.16 415.14zM327.46 390.4L111.78 133.33L118.82 53.33L198.82 60.37L414.29 317.22zM42.66 405.33H291.62L255.78 362.66H42.66zM148.48 234.66H42.66V192H112.64zM42.66 320H219.94L184.10 277.33H42.66zM42.66 320" />
      </SvgIcon>
    );
  })
);

Annotations.displayName = 'Annotations';

export { Annotations };
export type { IconComponentProps } from '../types';
