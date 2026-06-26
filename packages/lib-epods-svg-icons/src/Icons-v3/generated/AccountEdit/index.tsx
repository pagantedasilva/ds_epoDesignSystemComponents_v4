/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AccountEdit = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountEditIcon" ref={ref} {...props}>
        <path d="M438.18 241.28L416.85 219.94L372.90 263.68L394.24 285.01A11.73 11.73 0 0 0 410.66 285.01L438.18 257.70C442.45 253.44 442.45 245.76 438.18 241.28M231.25 122.02L360.32 251.30L404.26 207.57L274.98 78.07H231.25zM231.25 227.41C136.74 227.41 60.58 189.22 60.58 142.08V99.41H188.58V139.94L273.92 225.28Q252.58 227.41 231.25 227.41M231.25 440.74A85.33 85.33 0 1 1 231.25 270.08A85.33 85.33 0 0 1 231.25 440.74M231.25 440.74" />
      </SvgIcon>
    );
  })
);

AccountEdit.displayName = 'AccountEdit';

export { AccountEdit };
export type { IconComponentProps } from '../types';
