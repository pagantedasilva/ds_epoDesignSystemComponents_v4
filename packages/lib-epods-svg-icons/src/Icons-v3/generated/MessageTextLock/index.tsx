/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MessageTextLock = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MessageTextLockIcon" ref={ref} {...props}>
        <path d="M416 490.66A53.33 53.33 0 0 1 362.66 437.33V426.66A21.33 21.33 0 0 1 341.33 405.33V320A21.33 21.33 0 0 1 362.66 298.66H469.33A21.33 21.33 0 0 1 490.66 320V405.33A21.33 21.33 0 0 1 469.33 426.66V437.33A53.33 53.33 0 0 1 416 490.66M416 469.33C433.70 469.33 448 455.04 448 437.33V426.66H384V437.33C384 455.04 398.29 469.33 416 469.33M64 448A42.66 42.66 0 0 1 21.33 405.33V21.33L106.66 106.66H405.33A42.66 42.66 0 0 1 448 149.33V256H341.33A42.66 42.66 0 0 0 298.66 298.66V448zM106.66 362.66H256V320H106.66zM106.66 298.66H256V256H106.66zM106.66 234.66H277.33V192H106.66zM106.66 234.66" />
      </SvgIcon>
    );
  })
);

MessageTextLock.displayName = 'MessageTextLock';

export { MessageTextLock };
export type { IconComponentProps } from '../types';
