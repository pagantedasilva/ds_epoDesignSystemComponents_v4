/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AccountLock = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountLockIcon" ref={ref} {...props}>
        <path d="M128 341.33A85.33 85.33 0 1 0 298.66 341.33A85.33 85.33 0 0 0 128 341.33M256 123.73C256 144.21 266.66 163.41 281.6 176.21V181.33Q281.6 193.92 285.44 205.22A320 320 0 0 1 213.33 213.33C119.04 213.33 42.66 175.14 42.66 128V85.33H256zM469.33 121.6V46.93C469.33 34.13 456.53 21.33 441.6 21.33H324.26C311.46 21.33 298.66 34.13 298.66 49.06V123.73C298.66 136.53 311.46 149.33 324.26 149.33V181.33C324.26 211.20 354.13 234.66 384 234.66S443.73 211.20 443.73 181.33V149.33C456.53 149.33 469.33 136.53 469.33 121.6M416 181.33C416 198.4 401.06 209.06 384 209.06S352 198.4 352 181.33V149.33H416zM416 181.33" />
      </SvgIcon>
    );
  })
);

AccountLock.displayName = 'AccountLock';

export { AccountLock };
export type { IconComponentProps } from '../types';
