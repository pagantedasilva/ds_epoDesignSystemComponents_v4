/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const KeyboardCapslock = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="KeyboardCapslockIcon" ref={ref} {...props}>
        <path d="M128 128V171.09H384V128zM256 332.8L157.86 235.09L128 264.96L256 392.96L384 264.96L354.13 235.09zM256 332.8" />
      </SvgIcon>
    );
  })
);

KeyboardCapslock.displayName = 'KeyboardCapslock';

export { KeyboardCapslock };
export type { IconComponentProps } from '../types';
