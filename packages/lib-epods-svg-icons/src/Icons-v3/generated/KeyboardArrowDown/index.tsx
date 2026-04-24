/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const KeyboardArrowDown = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="KeyboardArrowDownIcon" ref={ref} {...props}>
        <path d="M158.08 334.93L256 237.44L353.92 334.93L384 305.06L256 177.06L128 305.06zM158.08 334.93" />
      </SvgIcon>
    );
  })
);

KeyboardArrowDown.displayName = 'KeyboardArrowDown';

export { KeyboardArrowDown };
export type { IconComponentProps } from '../types';
