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
        <path d="M463.36 355.84C471.25 347.73 471.25 334.93 463.36 326.82L185.17 48.64A20.48 20.48 0 0 0 156.16 77.65L434.34 355.84A20.48 20.48 0 0 0 463.36 355.84M463.36 192C471.25 183.89 471.25 171.09 463.36 162.98L349.01 48.64A20.48 20.48 0 0 0 320 77.65L434.34 192A20.48 20.48 0 0 0 463.36 192M463.36 192" />
      </SvgIcon>
    );
  })
);

Gripper.displayName = 'Gripper';

export { Gripper };
export type { IconComponentProps } from '../types';
