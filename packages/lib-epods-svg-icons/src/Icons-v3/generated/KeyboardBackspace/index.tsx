/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const KeyboardBackspace = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="KeyboardBackspaceIcon" ref={ref} {...props}>
        <path d="M448 276.90V235.09H145.92L222.08 158.08L192 128L64 256L192 384L221.86 354.13L145.92 276.90zM448 276.90" />
      </SvgIcon>
    );
  })
);

KeyboardBackspace.displayName = 'KeyboardBackspace';

export { KeyboardBackspace };
export type { IconComponentProps } from '../types';
