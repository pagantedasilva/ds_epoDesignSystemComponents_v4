/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const KeyboardArrowLeft = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="KeyboardArrowLeftIcon" ref={ref} {...props}>
        <path d="M328.96 168.96L299.09 139.09L171.09 267.09L299.09 395.09L328.96 365.01L230.82 266.88zM328.96 168.96" />
      </SvgIcon>
    );
  })
);

KeyboardArrowLeft.displayName = 'KeyboardArrowLeft';

export { KeyboardArrowLeft };
export type { IconComponentProps } from '../types';
