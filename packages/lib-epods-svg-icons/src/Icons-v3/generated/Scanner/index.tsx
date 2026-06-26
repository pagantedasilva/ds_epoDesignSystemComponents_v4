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
        <path d="M404.90 148.90V192H192V148.90zM148.90 148.90V192H107.09V148.90zM421.97 283.94C436.90 279.89 448 261.97 448 244.90V128C448 104.96 427.94 84.90 404.90 84.90H107.09A43.94 43.94 0 0 0 64 128V212.90C64 235.94 84.05 256 107.09 256H375.04L75.09 364.8L90.02 404.90zM421.97 283.94" />
      </SvgIcon>
    );
  })
);

Scanner.displayName = 'Scanner';

export { Scanner };
export type { IconComponentProps } from '../types';
