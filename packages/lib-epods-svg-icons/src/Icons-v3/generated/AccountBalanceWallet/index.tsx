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
        <path d="M330.45 224C348.58 224 362.45 238.08 362.45 256S348.58 288 330.45 288C312.53 288 298.45 273.92 298.45 256S312.53 224 330.45 224M245.54 171.09V340.90H458.45V171.09zM437.54 128V107.09C437.54 84.05 417.49 64 394.45 64H96.64A43.30 43.30 0 0 0 53.54 107.09V404.90C53.54 427.94 72.74 448 96.64 448H394.45C417.49 448 437.54 427.94 437.54 404.90V384H245.54C221.65 384 202.45 363.94 202.45 340.90V171.09C202.45 148.05 221.65 128 245.54 128zM437.54 128" />
      </SvgIcon>
    );
  })
);

AccountBalanceWallet.displayName = 'AccountBalanceWallet';

export { AccountBalanceWallet };
export type { IconComponentProps } from '../types';
