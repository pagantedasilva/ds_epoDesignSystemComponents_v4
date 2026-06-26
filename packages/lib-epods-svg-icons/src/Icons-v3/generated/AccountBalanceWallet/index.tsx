/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AccountBalanceWallet = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountBalanceWalletIcon" ref={ref} {...props}>
        <path d="M340.90 224C359.04 224 372.90 238.08 372.90 256S359.04 288 340.90 288C322.98 288 308.90 273.92 308.90 256S322.98 224 340.90 224M256 171.09V340.90H468.90V171.09zM448 128V107.09C448 84.05 427.94 64 404.90 64H107.09A43.30 43.30 0 0 0 64 107.09V404.90C64 427.94 83.2 448 107.09 448H404.90C427.94 448 448 427.94 448 404.90V384H256C232.10 384 212.90 363.94 212.90 340.90V171.09C212.90 148.05 232.10 128 256 128zM448 128" />
      </SvgIcon>
    );
  })
);

AccountBalanceWallet.displayName = 'AccountBalanceWallet';

export { AccountBalanceWallet };
export type { IconComponentProps } from '../types';
