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
        <path d="M340.90 192V235.09H448V192zM192 192V235.09H299.09V192zM43.09 192V235.09H148.90V192zM43.09 320H448V276.90H43.09zM43.09 320" />
      </SvgIcon>
    );
  })
);

PowerInput.displayName = 'PowerInput';

export { PowerInput };
export type { IconComponentProps } from '../types';
