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
        <path d="M276.90 202.45V288.64H235.09V202.45zM276.90 117.54V160.64H235.09V117.54zM20.90 53.54L256 458.45L491.09 53.54zM20.90 53.54" />
      </SvgIcon>
    );
  })
);

Warning.displayName = 'Warning';

export { Warning };
export type { IconComponentProps } from '../types';
