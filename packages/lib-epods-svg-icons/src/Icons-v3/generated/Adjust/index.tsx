/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Adjust = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AdjustIcon" ref={ref} {...props}>
        <path d="M320 256C320 221.01 290.98 192 256 192S192 221.01 192 256S221.01 320 256 320S320 290.98 320 256M256 84.90C349.86 84.90 427.09 161.92 427.09 256S349.86 427.09 256 427.09S84.90 349.86 84.90 256S162.13 84.90 256 84.90M256 468.90A212.48 212.48 0 0 0 468.90 256A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 256A212.48 212.48 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

Adjust.displayName = 'Adjust';

export { Adjust };
export type { IconComponentProps } from '../types';
