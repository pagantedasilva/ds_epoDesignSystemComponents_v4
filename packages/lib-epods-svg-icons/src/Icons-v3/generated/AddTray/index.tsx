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
        <path d="M106.66 448H405.33Q423.04 448 435.41 435.41Q448.21 422.82 448 405.54V106.45Q448 89.17 435.41 76.58Q422.82 63.78 405.54 64.00H106.45A41.6 41.6 0 0 0 64 106.66V405.33A41.81 41.81 0 0 0 106.66 448M320 192H405.33V405.33H106.66V192H192A62.93 62.93 0 0 1 256 128Q282.45 128 300.8 146.56Q320 165.76 320 192M346.45 278.40H271.78V203.73H240.21V278.40H165.54V309.76H240.21V384.42H271.78V309.76H346.45zM346.45 278.40" />
      </SvgIcon>
    );
  })
);

AddTray.displayName = 'AddTray';

export { AddTray };
export type { IconComponentProps } from '../types';
