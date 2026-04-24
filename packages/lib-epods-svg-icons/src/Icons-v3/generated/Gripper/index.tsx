/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Gripper = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="GripperIcon" ref={ref} {...props}>
        <path d="M409.64 409.59C417.53 401.48 417.53 388.68 409.64 380.57L131.45 102.39A20.48 20.48 0 0 0 102.44 131.40L380.63 409.59A20.48 20.48 0 0 0 409.64 409.59M409.64 245.75C417.53 237.64 417.53 224.84 409.64 216.73L295.29 102.39A20.48 20.48 0 0 0 266.28 131.40L380.63 245.75A20.48 20.48 0 0 0 409.64 245.75M409.64 245.75" />
      </SvgIcon>
    );
  })
);

Gripper.displayName = 'Gripper';

export { Gripper };
export type { IconComponentProps } from '../types';
