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
        <path d="M84.90 404.90H448V276.90H84.90zM84.90 128V256H448V128zM84.90 128" />
      </SvgIcon>
    );
  })
);

ViewStream.displayName = 'ViewStream';

export { ViewStream };
export type { IconComponentProps } from '../types';
