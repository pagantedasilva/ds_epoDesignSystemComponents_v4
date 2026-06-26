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
        <path d="M43.09 64V212.90L363.09 256L43.09 299.09V448L491.09 256zM43.09 64" />
      </SvgIcon>
    );
  })
);

Send.displayName = 'Send';

export { Send };
export type { IconComponentProps } from '../types';
