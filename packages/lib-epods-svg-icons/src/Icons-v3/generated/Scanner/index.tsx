/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Scanner = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ScannerIcon" ref={ref} {...props}>
        <path d="M404.90 160V203.09H192V160zM148.90 160V203.09H107.09V160zM421.97 295.04C436.90 290.98 448 273.06 448 256V139.09C448 116.05 427.94 96 404.90 96H107.09A43.94 43.94 0 0 0 64 139.09V224C64 247.04 84.05 267.09 107.09 267.09H375.04L75.09 375.89L90.02 416zM421.97 295.04" />
      </SvgIcon>
    );
  })
);

Scanner.displayName = 'Scanner';

export { Scanner };
export type { IconComponentProps } from '../types';
