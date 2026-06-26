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
        <path d="M212.90 320C362.02 299.09 427.09 192 448 84.90C395.09 160 320 193.92 212.90 193.92V107.09L64 256L212.90 404.90zM212.90 320" />
      </SvgIcon>
    );
  })
);

Reply.displayName = 'Reply';

export { Reply };
export type { IconComponentProps } from '../types';
