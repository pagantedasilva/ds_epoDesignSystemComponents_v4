/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Info = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="InfoIcon" ref={ref} {...props}>
        <path d="M276.90 319.99V363.09H235.09V319.99zM276.90 148.90V276.90H235.09V148.90zM256 468.90A212.48 212.48 0 0 0 468.90 255.99A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 255.99A212.48 212.48 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

Info.displayName = 'Info';

export { Info };
export type { IconComponentProps } from '../types';
