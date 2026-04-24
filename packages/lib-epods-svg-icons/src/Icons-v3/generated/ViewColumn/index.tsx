/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ViewColumn = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ViewColumnIcon" ref={ref} {...props}>
        <path d="M330.45 394.45H437.54V117.54H330.45zM74.45 117.54V394.45H181.54V117.54zM202.45 117.54V394.45H309.54V117.54zM202.45 117.54" />
      </SvgIcon>
    );
  })
);

ViewColumn.displayName = 'ViewColumn';

export { ViewColumn };
export type { IconComponentProps } from '../types';
