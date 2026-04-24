/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MoveToInbox = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MoveToInboxIcon" ref={ref} {...props}>
        <path d="M340.90 299.09L256.00 212.90L171.09 299.09H212.90V363.09H299.09V299.09zM404.90 192V404.90H106.02V192H192.00C192.00 157.01 221.01 128 256.00 128S320.00 157.01 320.00 192zM404.90 448C427.94 448 448.00 427.94 448.00 404.90V107.09C448.00 84.05 427.94 64 404.90 64H106.02A42.66 42.66 0 0 0 64.00 107.09V404.90A42.66 42.66 0 0 0 106.02 448zM404.90 448" />
      </SvgIcon>
    );
  })
);

MoveToInbox.displayName = 'MoveToInbox';

export { MoveToInbox };
export type { IconComponentProps } from '../types';
