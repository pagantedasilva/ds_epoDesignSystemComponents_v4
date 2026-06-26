/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Attachment = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AttachmentIcon" ref={ref} {...props}>
        <path d="M43.09 244.90A117.33 117.33 0 0 0 160 363.09H384C430.93 363.09 468.90 324.05 468.90 276.90S430.93 192 384 192H203.09A54.18 54.18 0 0 0 148.90 244.90A55.46 55.46 0 0 0 203.09 299.09H363.09V256H200.96C189.01 256 189.01 235.09 200.96 235.09H384C407.04 235.09 427.09 254.08 427.09 276.90C427.09 299.94 407.04 320 384 320H160A75.52 75.52 0 0 1 84.90 244.90A74.66 74.66 0 0 1 160 171.09H363.09V128H160A116.48 116.48 0 0 0 43.09 244.90M43.09 244.90" />
      </SvgIcon>
    );
  })
);

Attachment.displayName = 'Attachment';

export { Attachment };
export type { IconComponentProps } from '../types';
