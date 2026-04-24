/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AccountOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountOutlineIcon" ref={ref} {...props}>
        <path d="M256 386.13A44.8 44.8 0 1 0 256 296.53A44.8 44.8 0 0 0 256 386.13M256 194.13C319.36 194.13 386.13 162.98 386.13 149.33V125.86H125.86V149.33C125.86 162.98 192.64 194.13 256 194.13M256 426.66A85.33 85.33 0 1 1 256 256A85.33 85.33 0 0 1 256 426.66M256 234.66C199.04 234.66 85.33 206.08 85.33 149.33V85.33H426.66V149.33C426.66 206.08 312.96 234.66 256 234.66M256 234.66" />
      </SvgIcon>
    );
  })
);

AccountOutline.displayName = 'AccountOutline';

export { AccountOutline };
export type { IconComponentProps } from '../types';
