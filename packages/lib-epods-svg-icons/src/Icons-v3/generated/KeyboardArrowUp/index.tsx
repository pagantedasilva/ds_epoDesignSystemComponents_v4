/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const KeyboardArrowUp = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="KeyboardArrowUpIcon" ref={ref} {...props}>
        <path d="M158.08 183.25L256 280.96L353.92 183.25L384 213.33L256 341.33L128 213.33zM158.08 183.25" />
      </SvgIcon>
    );
  })
);

KeyboardArrowUp.displayName = 'KeyboardArrowUp';

export { KeyboardArrowUp };
export type { IconComponentProps } from '../types';
