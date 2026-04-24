/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Receipt = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ReceiptIcon" ref={ref} {...props}>
        <path d="M64 43.09V468.90L96 436.90L128 468.90L160 436.90L192 468.90L224 436.90L256 468.90L288 436.90L320 468.90L352 436.90L384 468.90L416 436.90L448 468.90V43.09L416 75.09L384 43.09L352 75.09L320 43.09L288 75.09L256 43.09L224 75.09L192 43.09L160 75.09L128 43.09L96 75.09zM384 320V363.09H128V320zM384 235.09V276.90H128V235.09zM384 148.90V192H128V148.90zM384 148.90" />
      </SvgIcon>
    );
  })
);

Receipt.displayName = 'Receipt';

export { Receipt };
export type { IconComponentProps } from '../types';
