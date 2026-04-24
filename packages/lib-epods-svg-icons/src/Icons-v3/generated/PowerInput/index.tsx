/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PowerInput = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PowerInputIcon" ref={ref} {...props}>
        <path d="M351.36 192V235.09H458.45V192zM202.45 192V235.09H309.54V192zM53.54 192V235.09H159.36V192zM53.54 320H458.45V276.90H53.54zM53.54 320" />
      </SvgIcon>
    );
  })
);

PowerInput.displayName = 'PowerInput';

export { PowerInput };
export type { IconComponentProps } from '../types';
