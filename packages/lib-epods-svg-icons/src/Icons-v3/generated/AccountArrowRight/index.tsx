/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AccountArrowRight = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountArrowRightIcon" ref={ref} {...props}>
        <path d="M128 341.33A85.33 85.33 0 1 0 298.66 341.33A85.33 85.33 0 0 0 128 341.33M213.33 213.33C119.04 213.33 42.66 175.14 42.66 128V85.33H279.25A128 128 0 0 0 314.45 196.69A298.66 298.66 0 0 1 213.33 213.33M490.66 106.66L426.66 170.66V128H341.33V85.33H426.66V42.66zM490.66 106.66" />
      </SvgIcon>
    );
  })
);

AccountArrowRight.displayName = 'AccountArrowRight';

export { AccountArrowRight };
export type { IconComponentProps } from '../types';
