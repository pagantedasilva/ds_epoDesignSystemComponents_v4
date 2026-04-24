/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ChatBubbleOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ChatBubbleOutlineIcon" ref={ref} {...props}>
        <path d="M427.09 171.09V427.09H84.90V128L128 171.09zM427.09 468.90C449.92 468.90 468.90 449.92 468.90 427.09V171.09C468.90 148.05 449.92 128 427.09 128H128L43.09 43.09V427.09C43.09 449.92 62.08 468.90 84.90 468.90zM427.09 468.90" />
      </SvgIcon>
    );
  })
);

ChatBubbleOutline.displayName = 'ChatBubbleOutline';

export { ChatBubbleOutline };
export type { IconComponentProps } from '../types';
