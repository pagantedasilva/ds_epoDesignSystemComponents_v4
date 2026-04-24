/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const InsertMedia = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="InsertMediaIcon" ref={ref} {...props}>
        <path d="M192.00 128H277.33Q286.50 128 292.48 134.18Q298.88 140.16 298.66 149.33V170.66L341.33 148.26V235.73L298.66 213.33V234.66Q298.66 243.84 292.48 249.81A21.33 21.33 0 0 1 277.33 256H192.00Q182.82 256 176.85 249.81Q170.45 243.84 170.66 234.66V149.33Q170.66 140.16 176.85 134.18Q182.82 127.78 192.00 128M128.00 42.66Q110.50 42.66 97.92 55.25Q85.12 67.84 85.33 85.33V426.66Q85.33 444.16 97.92 456.74Q110.50 469.54 128.00 469.33H298.66L426.66 341.33V85.33Q426.66 67.62 414.08 55.25Q401.49 42.45 384.00 42.66zM277.33 320V426.66H128.00V85.33H384.00V320zM277.33 320" />
      </SvgIcon>
    );
  })
);

InsertMedia.displayName = 'InsertMedia';

export { InsertMedia };
export type { IconComponentProps } from '../types';
