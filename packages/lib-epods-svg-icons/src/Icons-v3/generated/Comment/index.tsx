/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Comment = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CommentIcon" ref={ref} {...props}>
        <path d="M384.00 340.90V384H128.00V340.90zM384.00 276.90V320H128.00V276.90zM384.00 212.90V256H128.00V212.90zM468.90 427.09V43.09L384.00 128H84.90A42.66 42.66 0 0 0 43.09 171.09V427.09C43.09 449.92 62.08 468.90 84.90 468.90H427.09C449.92 468.90 468.90 449.92 468.90 427.09M468.90 427.09" />
      </SvgIcon>
    );
  })
);

Comment.displayName = 'Comment';

export { Comment };
export type { IconComponentProps } from '../types';
