/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ViewCompact = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ViewCompactIcon" ref={ref} {...props}>
        <path d="M64 404.90H468.90V276.90H64zM212.90 107.09V256H468.90V107.09zM64 107.09V256H192V107.09zM64 107.09" />
      </SvgIcon>
    );
  })
);

ViewCompact.displayName = 'ViewCompact';

export { ViewCompact };
export type { IconComponentProps } from '../types';
