/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const BriefcaseAccount = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BriefcaseAccountIcon" ref={ref} {...props}>
        <path d="M426.66 373.33H341.33V416.00A42.66 42.66 0 0 1 298.66 458.66H213.33A42.66 42.66 0 0 1 170.66 416.00V373.33H85.33A42.66 42.66 0 0 1 42.66 330.66V96C42.66 72.53 61.86 53.33 85.33 53.33H426.66A42.66 42.66 0 0 1 469.33 96V330.66A42.66 42.66 0 0 1 426.66 373.33M213.33 416.00H298.66V373.33H213.33zM256 309.33A53.33 53.33 0 1 0 256 202.66A53.33 53.33 0 0 0 256 309.33M362.66 96H149.33V122.66C149.33 152.10 197.12 176 256 176S362.66 152.10 362.66 122.66zM362.66 96" />
      </SvgIcon>
    );
  })
);

BriefcaseAccount.displayName = 'BriefcaseAccount';

export { BriefcaseAccount };
export type { IconComponentProps } from '../types';
