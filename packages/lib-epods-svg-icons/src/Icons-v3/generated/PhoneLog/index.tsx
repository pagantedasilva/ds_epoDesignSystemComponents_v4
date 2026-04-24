/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PhoneLog = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PhoneLogIcon" ref={ref} {...props}>
        <path d="M426.66 181.33A21.33 21.33 0 0 0 448 160V85.33A21.33 21.33 0 0 0 426.66 64A362.66 362.66 0 0 0 64 426.66A21.33 21.33 0 0 0 85.33 448H160A21.33 21.33 0 0 0 181.33 426.66Q181.33 386.56 193.49 350.50C195.84 343.04 194.13 334.72 188.16 329.17L141.22 281.81A320 320 0 0 1 282.02 141.22L328.74 188.16A21.33 21.33 0 0 0 350.50 193.49Q386.56 181.54 426.66 181.33M256 448H298.66V405.33H256zM320 448H448V405.33H320zM256 384H298.66V341.33H256zM320 384H448V341.33H320zM256 320H298.66V277.33H256zM320 320H448V277.33H320zM320 320" />
      </SvgIcon>
    );
  })
);

PhoneLog.displayName = 'PhoneLog';

export { PhoneLog };
export type { IconComponentProps } from '../types';
