/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Reply = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ReplyIcon" ref={ref} {...props}>
        <path d="M212.90 331.09C362.02 310.18 427.09 203.09 448 96C395.09 171.09 320 205.01 212.90 205.01V118.18L64 267.09L212.90 416zM212.90 331.09" />
      </SvgIcon>
    );
  })
);

Reply.displayName = 'Reply';

export { Reply };
export type { IconComponentProps } from '../types';
