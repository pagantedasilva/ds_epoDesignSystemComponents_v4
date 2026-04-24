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
        <path d="M128 123.52V166.61H384V123.52zM256 328.32L157.86 230.61L128 260.48L256 388.48L384 260.48L354.13 230.61zM256 328.32" />
      </SvgIcon>
    );
  })
);

KeyboardCapslock.displayName = 'KeyboardCapslock';

export { KeyboardCapslock };
export type { IconComponentProps } from '../types';
