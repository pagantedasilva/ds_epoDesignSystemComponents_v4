/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Warning = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WarningIcon" ref={ref} {...props}>
        <path d="M276.90 212.90V299.09H235.09V212.90zM276.90 128V171.09H235.09V128zM20.90 64L256 468.90L491.09 64zM20.90 64" />
      </SvgIcon>
    );
  })
);

Warning.displayName = 'Warning';

export { Warning };
export type { IconComponentProps } from '../types';
