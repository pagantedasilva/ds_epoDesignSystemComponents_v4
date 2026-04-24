/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AccountArrowRight = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountArrowRightIcon" ref={ref} {...props}>
        <path d="M117.33 362.66A85.33 85.33 0 1 0 288 362.66A85.33 85.33 0 0 0 117.33 362.66M202.66 234.66C108.37 234.66 32 196.47 32 149.33V106.66H268.58A128 128 0 0 0 303.78 218.02A298.66 298.66 0 0 1 202.66 234.66M480 127.99L416 191.99V149.33H330.66V106.66H416V63.99zM480 127.99" />
      </SvgIcon>
    );
  })
);

AccountArrowRight.displayName = 'AccountArrowRight';

export { AccountArrowRight };
export type { IconComponentProps } from '../types';
