/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MailboxOpenOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MailboxOpenOutlineIcon" ref={ref} {...props}>
        <path d="M298.66 277.33H426.66V192H384V234.66H298.66zM384 426.66H170.66A106.66 106.66 0 0 1 64 320V128H21.33V85.33H448A42.66 42.66 0 0 1 490.66 128V320A106.66 106.66 0 0 1 384 426.66M234.66 128H106.66V320A64 64 0 0 0 234.66 320zM448 128H277.33V320A106.66 106.66 0 0 1 256 384H384A64 64 0 0 0 448 320zM448 128" />
      </SvgIcon>
    );
  })
);

MailboxOpenOutline.displayName = 'MailboxOpenOutline';

export { MailboxOpenOutline };
export type { IconComponentProps } from '../types';
