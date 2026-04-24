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
        <path d="M362.98 277.12H149.01L256.10 384.21zM149.01 234.88H362.98L256.10 127.78zM149.01 234.88" />
      </SvgIcon>
    );
  })
);

SortingNone.displayName = 'SortingNone';

export { SortingNone };
export type { IconComponentProps } from '../types';
