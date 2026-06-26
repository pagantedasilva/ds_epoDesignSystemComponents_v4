/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AccountCheck = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountCheckIcon" ref={ref} {...props}>
        <path d="M450.13 245.33L480 215.25L340.69 74.66L266.66 149.33L296.53 179.41L340.69 135.04zM213.33 149.33L277.33 85.33H64V128C64 175.14 140.37 213.33 234.66 213.33L275.2 211.20zM234.66 426.66A85.33 85.33 0 1 0 234.66 256A85.33 85.33 0 0 0 234.66 426.66M234.66 426.66" />
      </SvgIcon>
    );
  })
);

AccountCheck.displayName = 'AccountCheck';

export { AccountCheck };
export type { IconComponentProps } from '../types';
