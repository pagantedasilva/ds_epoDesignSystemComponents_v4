/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SortingNone = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SortingNoneIcon" ref={ref} {...props}>
        <path d="M363.30 276.90H149.33L256.42 384zM149.33 234.66H363.30L256.42 127.57zM149.33 234.66" />
      </SvgIcon>
    );
  })
);

SortingNone.displayName = 'SortingNone';

export { SortingNone };
export type { IconComponentProps } from '../types';
