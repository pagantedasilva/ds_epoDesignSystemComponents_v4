/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const KeyboardReturn = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="KeyboardReturnIcon" ref={ref} {...props}>
        <path d="M404.90 363.09H448V235.09H123.94L200.96 158.08L171.09 128L43.09 256L171.09 384L200.96 354.13L124.16 276.90H404.90zM404.90 363.09" />
      </SvgIcon>
    );
  })
);

KeyboardReturn.displayName = 'KeyboardReturn';

export { KeyboardReturn };
export type { IconComponentProps } from '../types';
