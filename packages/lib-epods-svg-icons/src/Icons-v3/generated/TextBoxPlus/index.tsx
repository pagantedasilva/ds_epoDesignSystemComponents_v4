/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const TextBoxPlus = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TextBoxPlusIcon" ref={ref} {...props}>
        <path d="M362.66 213.33H405.33V149.33H469.33V106.66H405.33V42.66H362.66V106.66H298.66V149.33H362.66zM256 149.33V192H149.33V149.33zM362.66 277.33H149.33V234.66H313.6A128 128 0 0 1 273.06 64H106.66A42.66 42.66 0 0 0 64 106.66V405.33C64 428.8 83.2 448 106.66 448H405.33A42.66 42.66 0 0 0 448 405.33V238.93A128 128 0 0 1 384 256L362.66 254.29zM362.66 320V362.66H149.33V320zM362.66 320" />
      </SvgIcon>
    );
  })
);

TextBoxPlus.displayName = 'TextBoxPlus';

export { TextBoxPlus };
export type { IconComponentProps } from '../types';
