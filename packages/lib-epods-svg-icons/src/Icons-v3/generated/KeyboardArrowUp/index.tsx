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
        <path d="M158.08 176.96L256 274.66L353.92 176.96L384 207.04L256 335.04L128 207.04zM158.08 176.96" />
      </SvgIcon>
    );
  })
);

KeyboardArrowUp.displayName = 'KeyboardArrowUp';

export { KeyboardArrowUp };
export type { IconComponentProps } from '../types';
