/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const NotificationsOff = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NotificationsOffIcon" ref={ref} {...props}>
        <path d="M384 199.04L193.06 400L208 407.04H209.06L215.04 410.02C218.02 411.09 221.01 411.09 224 412.16V427.09C224 445.01 238.08 459.09 256 459.09S288 445.01 288 427.09V412.16C349.01 397.01 384 343.04 384 276.90zM256 43.09A41.81 41.81 0 0 0 212.90 84.90H299.09C299.09 61.01 279.89 43.09 256 43.09M167.04 381.01C260.48 284.16 354.77 187.94 448 90.88L420.90 64L378.02 107.09H84.90V128L128 171.09V277.97C128 305.06 133.97 330.02 145.06 350.93L84.90 410.02L112 437.97zM167.04 381.01" />
      </SvgIcon>
    );
  })
);

NotificationsOff.displayName = 'NotificationsOff';

export { NotificationsOff };
export type { IconComponentProps } from '../types';
