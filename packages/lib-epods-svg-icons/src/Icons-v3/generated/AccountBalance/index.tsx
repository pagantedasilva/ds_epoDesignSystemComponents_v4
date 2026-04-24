/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AccountBalance = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountBalanceIcon" ref={ref} {...props}>
        <path d="M255.36 480L458.45 372.90V329.81H53.54V372.90zM351.36 288H415.36V137.81H351.36zM53.54 32V96H458.45V32zM223.36 288H287.36V137.81H223.36zM95.36 288H159.36V137.81H95.36zM95.36 288" />
      </SvgIcon>
    );
  })
);

AccountBalance.displayName = 'AccountBalance';

export { AccountBalance };
export type { IconComponentProps } from '../types';
