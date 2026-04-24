/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Send = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SendIcon" ref={ref} {...props}>
        <path d="M32 64V212.90L352 256L32 299.09V448L480 256zM32 64" />
      </SvgIcon>
    );
  })
);

Send.displayName = 'Send';

export { Send };
export type { IconComponentProps } from '../types';
