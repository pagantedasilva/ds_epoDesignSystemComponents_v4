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
        <path d="M437.33 512A53.33 53.33 0 0 1 384 458.66V448A21.33 21.33 0 0 1 362.66 426.66V341.33A21.33 21.33 0 0 1 384 320H490.66A21.33 21.33 0 0 1 512 341.33V426.66A21.33 21.33 0 0 1 490.66 448V458.66A53.33 53.33 0 0 1 437.33 512M437.33 490.66C455.04 490.66 469.33 476.37 469.33 458.66V448H405.33V458.66C405.33 476.37 419.62 490.66 437.33 490.66M85.33 469.33A42.66 42.66 0 0 1 42.66 426.66V42.66L128 128H426.66A42.66 42.66 0 0 1 469.33 170.66V277.33H362.66A42.66 42.66 0 0 0 320 320V469.33zM128 384H277.33V341.33H128zM128 320H277.33V277.33H128zM128 256H298.66V213.33H128zM128 256" />
      </SvgIcon>
    );
  })
);

MessageTextLock.displayName = 'MessageTextLock';

export { MessageTextLock };
export type { IconComponentProps } from '../types';
