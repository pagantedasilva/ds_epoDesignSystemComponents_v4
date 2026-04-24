/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const KeyboardArrowRight = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="KeyboardArrowRightIcon" ref={ref} {...props}>
        <path d="M177.06 158.08L275.2 256.21L177.06 354.13L206.93 384L334.93 256L206.93 128zM177.06 158.08" />
      </SvgIcon>
    );
  })
);

KeyboardArrowRight.displayName = 'KeyboardArrowRight';

export { KeyboardArrowRight };
export type { IconComponentProps } from '../types';
