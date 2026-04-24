/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const KeyPlus = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="KeyPlusIcon" ref={ref} {...props}>
        <path d="M160 458.66C202.66 458.66 236.8 433.06 249.6 394.66H448V330.66H384V266.66H320V330.66H249.6A95.57 95.57 0 0 0 64 362.66C64 416 106.66 458.66 160 458.66M160 394.66C142.93 394.66 128 379.73 128 362.66S142.93 330.66 160 330.66S192 345.6 192 362.66S177.06 394.66 160 394.66M170.66 160H234.66V224H277.33V160H341.33V117.33H277.33V53.33H234.66V117.33H170.66zM170.66 160" />
      </SvgIcon>
    );
  })
);

KeyPlus.displayName = 'KeyPlus';

export { KeyPlus };
export type { IconComponentProps } from '../types';
