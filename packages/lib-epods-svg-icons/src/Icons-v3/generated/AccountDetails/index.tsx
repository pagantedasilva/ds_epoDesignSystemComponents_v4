/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AccountDetails = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountDetailsIcon" ref={ref} {...props}>
        <path d="M234.66 320A64 64 0 1 0 106.66 320A64 64 0 0 0 234.66 320M298.66 85.33H42.66V128C42.66 175.14 100.26 213.33 170.66 213.33S298.66 175.14 298.66 128zM469.33 256V213.33H277.33V256zM469.33 341.33V298.66H277.33V341.33zM469.33 426.66V384H277.33V426.66zM469.33 426.66" />
      </SvgIcon>
    );
  })
);

AccountDetails.displayName = 'AccountDetails';

export { AccountDetails };
export type { IconComponentProps } from '../types';
