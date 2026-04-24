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
        <path d="M415.36 363.09H458.45V235.09H134.4L211.41 158.08L181.54 128L53.54 256L181.54 384L211.41 354.13L134.61 276.90H415.36zM415.36 363.09" />
      </SvgIcon>
    );
  })
);

KeyboardReturn.displayName = 'KeyboardReturn';

export { KeyboardReturn };
export type { IconComponentProps } from '../types';
