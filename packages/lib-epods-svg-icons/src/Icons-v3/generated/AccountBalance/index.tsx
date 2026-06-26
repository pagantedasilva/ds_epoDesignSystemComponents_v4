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
        <path d="M244.90 491.09L448 384V340.90H43.09V384zM340.90 299.09H404.90V148.90H340.90zM43.09 43.09V107.09H448V43.09zM212.90 299.09H276.90V148.90H212.90zM84.90 299.09H148.90V148.90H84.90zM84.90 299.09" />
      </SvgIcon>
    );
  })
);

AccountBalance.displayName = 'AccountBalance';

export { AccountBalance };
export type { IconComponentProps } from '../types';
