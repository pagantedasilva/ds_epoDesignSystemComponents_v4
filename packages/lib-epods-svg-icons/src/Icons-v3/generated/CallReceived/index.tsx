/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CallReceived = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CallReceivedIcon" ref={ref} {...props}>
        <path d="M427.09 396.8L178.98 149.12H320V107.30H107.09V320H148.90V179.20L397.01 426.88zM427.09 396.8" />
      </SvgIcon>
    );
  })
);

CallReceived.displayName = 'CallReceived';

export { CallReceived };
export type { IconComponentProps } from '../types';
