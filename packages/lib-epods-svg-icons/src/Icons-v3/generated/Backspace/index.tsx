/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Backspace = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BackspaceIcon" ref={ref} {...props}>
        <path d="M404.90 179.20L328.96 256L404.90 332.8L375.04 363.09L299.09 286.08L221.86 362.66L192 333.22L268.8 256L192 179.20L221.86 148.90L299.09 225.92L375.04 149.12zM468.90 448C491.94 448 512 427.94 512 404.90V107.09C512 84.05 491.94 64 468.90 64H148.90C133.97 64 123.09 71.89 114.98 83.2L0 256L115.2 428.8C123.09 439.89 133.97 448 148.90 448zM468.90 448" />
      </SvgIcon>
    );
  })
);

Backspace.displayName = 'Backspace';

export { Backspace };
export type { IconComponentProps } from '../types';
