/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Account = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountIcon" ref={ref} {...props}>
        <path d="M256 426.66A85.33 85.33 0 1 0 256 256A85.33 85.33 0 0 0 256 426.66M256 213.33C350.29 213.33 426.66 175.14 426.66 128V85.33H85.33V128C85.33 175.14 161.70 213.33 256 213.33M256 213.33" />
      </SvgIcon>
    );
  })
);

Account.displayName = 'Account';

export { Account };
export type { IconComponentProps } from '../types';
