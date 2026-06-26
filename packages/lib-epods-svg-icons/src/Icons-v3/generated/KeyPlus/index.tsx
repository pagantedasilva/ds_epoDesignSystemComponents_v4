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
        <path d="M160 448C202.66 448 236.8 422.4 249.6 384H448V320H384V256H320V320H249.6A95.57 95.57 0 0 0 64 352C64 405.33 106.66 448 160 448M160 384C142.93 384 128 369.06 128 352S142.93 320 160 320S192 334.93 192 352S177.06 384 160 384M170.66 149.33H234.66V213.33H277.33V149.33H341.33V106.66H277.33V42.66H234.66V106.66H170.66zM170.66 149.33" />
      </SvgIcon>
    );
  })
);

KeyPlus.displayName = 'KeyPlus';

export { KeyPlus };
export type { IconComponentProps } from '../types';
