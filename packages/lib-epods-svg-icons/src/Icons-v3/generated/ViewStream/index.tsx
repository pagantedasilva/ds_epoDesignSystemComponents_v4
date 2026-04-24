/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ViewStream = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ViewStreamIcon" ref={ref} {...props}>
        <path d="M74.45 394.45H437.54V266.45H74.45zM74.45 117.54V245.54H437.54V117.54zM74.45 117.54" />
      </SvgIcon>
    );
  })
);

ViewStream.displayName = 'ViewStream';

export { ViewStream };
export type { IconComponentProps } from '../types';
