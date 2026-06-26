/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LineTool = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LineToolIcon" ref={ref} {...props}>
        <path d="M438.4 438.4A32.64 32.64 0 1 1 392.53 392.53A32.64 32.64 0 0 1 438.39 438.61M390.4 359.89L152.10 121.6L121.6 152.10L359.89 390.4zM73.6 119.46A32.42 32.42 0 1 0 119.68 73.38A32.64 32.64 0 0 0 73.6 119.46M73.6 119.46" />
      </SvgIcon>
    );
  })
);

LineTool.displayName = 'LineTool';

export { LineTool };
export type { IconComponentProps } from '../types';
