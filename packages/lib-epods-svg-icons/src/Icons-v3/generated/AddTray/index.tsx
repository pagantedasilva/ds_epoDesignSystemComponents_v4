/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AddTray = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AddTrayIcon" ref={ref} {...props}>
        <path d="M106.67 448.00H405.33Q423.04 448.00 435.41 435.41Q448.21 422.82 448.00 405.54V106.45Q448.00 89.17 435.41 76.58Q422.83 63.78 405.55 64.00H106.45A41.6 41.6 0 0 0 64.00 106.66V405.33A41.81 41.81 0 0 0 106.67 448.00M320.00 192.00H405.33V405.33H106.67V192.00H192.00A62.93 62.93 0 0 1 256.00 128.00Q282.45 128.00 300.80 146.56Q320.00 165.76 320.00 192.00M346.45 278.40H271.79V203.73H240.21V278.40H165.55V309.76H240.21V384.42H271.79V309.76H346.45zM346.45 278.40" />
      </SvgIcon>
    );
  })
);

AddTray.displayName = 'AddTray';

export { AddTray };
export type { IconComponentProps } from '../types';
