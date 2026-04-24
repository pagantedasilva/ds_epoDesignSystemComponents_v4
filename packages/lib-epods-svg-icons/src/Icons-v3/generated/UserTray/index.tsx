/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const UserTray = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="UserTrayIcon" ref={ref} {...props}>
        <path d="M106.45 448H405.33A42.66 42.66 0 0 0 448.00 405.33V106.66A42.66 42.66 0 0 0 405.33 64H106.45A42.66 42.66 0 0 0 64.00 106.66L64.21 405.33C64.21 428.8 82.77 448 106.45 448M320.00 192H405.33V405.33H106.45V192H192.00A64 64 0 0 1 320.00 192M286.08 371.41A42.66 42.66 0 1 1 226.13 311.46A42.66 42.66 0 0 1 285.86 371.2M341.33 234.66C341.33 258.13 303.14 277.33 256.00 277.33S170.66 258.13 170.66 234.66zM341.33 234.66" />
      </SvgIcon>
    );
  })
);

UserTray.displayName = 'UserTray';

export { UserTray };
export type { IconComponentProps } from '../types';
