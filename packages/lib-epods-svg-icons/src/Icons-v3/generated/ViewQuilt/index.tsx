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
        <path d="M212.90 404.90H448V276.90H212.90zM340.90 128V256H448V128zM84.90 128V404.90H192V128zM212.90 128V256H320V128zM212.90 128" />
      </SvgIcon>
    );
  })
);

ViewQuilt.displayName = 'ViewQuilt';

export { ViewQuilt };
export type { IconComponentProps } from '../types';
