/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CallMade = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CallMadeIcon" ref={ref} {...props}>
        <path d="M202.88 415.89H415.78V202.98H373.97V343.78L125.86 96.10L96.21 126.18L343.68 374.08H202.88zM202.88 415.89" />
      </SvgIcon>
    );
  })
);

CallMade.displayName = 'CallMade';

export { CallMade };
export type { IconComponentProps } from '../types';
