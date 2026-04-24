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
        <path d="M334.93 157.86L305.06 128L177.06 256L305.06 384L334.93 353.92L236.8 255.78zM334.93 157.86" />
      </SvgIcon>
    );
  })
);

KeyboardArrowLeft.displayName = 'KeyboardArrowLeft';

export { KeyboardArrowLeft };
export type { IconComponentProps } from '../types';
