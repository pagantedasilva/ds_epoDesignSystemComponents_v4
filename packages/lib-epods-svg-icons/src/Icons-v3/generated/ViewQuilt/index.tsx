/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ViewQuilt = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ViewQuiltIcon" ref={ref} {...props}>
        <path d="M202.45 394.45H437.54V266.45H202.45zM330.45 117.54V245.54H437.54V117.54zM74.45 117.54V394.45H181.54V117.54zM202.45 117.54V245.54H309.54V117.54zM202.45 117.54" />
      </SvgIcon>
    );
  })
);

ViewQuilt.displayName = 'ViewQuilt';

export { ViewQuilt };
export type { IconComponentProps } from '../types';
