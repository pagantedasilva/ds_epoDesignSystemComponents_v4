/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Error = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ErrorIcon" ref={ref} {...props}>
        <path d="M276.90 235.09V363.09H235.09V235.09zM276.90 148.90V191.99H235.09V148.90zM256 468.90A212.48 212.48 0 0 0 468.90 255.99A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 255.99A212.48 212.48 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

Error.displayName = 'Error';

export { Error };
export type { IconComponentProps } from '../types';
