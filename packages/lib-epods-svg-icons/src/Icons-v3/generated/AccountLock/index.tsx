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
        <path d="M128 373.33A85.33 85.33 0 1 0 298.66 373.33A85.33 85.33 0 0 0 128 373.33M256 155.73C256 176.21 266.66 195.41 281.6 208.21V213.33Q281.6 225.91 285.44 237.22A320 320 0 0 1 213.33 245.33C119.04 245.33 42.66 207.14 42.66 159.99V117.33H256zM469.33 153.59V78.93C469.33 66.13 456.53 53.33 441.6 53.33H324.26C311.46 53.33 298.66 66.13 298.66 81.06V155.73C298.66 168.53 311.46 181.33 324.26 181.33V213.33C324.26 243.19 354.13 266.66 384 266.66S443.73 243.19 443.73 213.33V181.33C456.53 181.33 469.33 168.53 469.33 153.59M416 213.33C416 230.39 401.06 241.06 384 241.06S352 230.39 352 213.33V181.33H416zM416 213.33" />
      </SvgIcon>
    );
  })
);

AccountLock.displayName = 'AccountLock';

export { AccountLock };
export type { IconComponentProps } from '../types';
