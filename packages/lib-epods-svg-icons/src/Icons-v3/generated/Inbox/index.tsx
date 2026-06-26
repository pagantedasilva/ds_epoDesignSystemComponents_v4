/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Inbox = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="InboxIcon" ref={ref} {...props}>
        <path d="M404.90 192V404.90H106.02V192H192C192 157.01 221.01 128 256 128S320 157.01 320 192zM404.90 448C427.94 448 448 428.8 448 404.90V107.09C448 84.05 427.94 64 404.90 64H106.02A42.66 42.66 0 0 0 64 107.09V404.90C64 429.01 81.92 448 106.02 448zM404.90 448" />
      </SvgIcon>
    );
  })
);

Inbox.displayName = 'Inbox';

export { Inbox };
export type { IconComponentProps } from '../types';
