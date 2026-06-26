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
        <path d="M340.90 404.90H448V128H340.90zM84.90 128V404.90H192V128zM212.90 128V404.90H320V128zM212.90 128" />
      </SvgIcon>
    );
  })
);

ViewColumn.displayName = 'ViewColumn';

export { ViewColumn };
export type { IconComponentProps } from '../types';
