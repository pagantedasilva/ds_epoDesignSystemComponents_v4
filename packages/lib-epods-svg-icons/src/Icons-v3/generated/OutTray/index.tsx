/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const OutTray = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="OutTrayIcon" ref={ref} {...props}>
        <path d="M106.45 448H405.33A42.66 42.66 0 0 0 448.00 405.33V106.66A42.66 42.66 0 0 0 405.33 64H106.45A42.66 42.66 0 0 0 64.00 106.66L64.21 405.33C64.21 428.8 82.77 448 106.45 448M320.00 192H405.33V405.33H106.45V192H192.00A64 64 0 0 1 320.00 192M234.45 297.17V182.82H277.33V297.17L315.09 252.8L341.33 283.52L256.00 384L170.66 283.52L196.69 252.8zM234.45 297.17" />
      </SvgIcon>
    );
  })
);

OutTray.displayName = 'OutTray';

export { OutTray };
export type { IconComponentProps } from '../types';
