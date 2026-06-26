/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ShieldLock = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ShieldLockIcon" ref={ref} {...props}>
        <path d="M256 490.66L64 405.33V277.33C64 158.93 145.92 48.21 256 21.33C366.08 48.21 448 158.93 448 277.33V405.33zM256 362.66C285.86 362.66 315.73 339.20 315.73 309.33V277.33C328.53 277.33 341.33 264.53 341.33 249.6V174.93C341.33 162.13 328.53 149.33 313.6 149.33H196.26C183.46 149.33 170.66 162.13 170.66 177.06V251.73C170.66 264.53 183.46 277.33 196.26 277.33V309.33C196.26 339.20 226.13 362.66 256 362.66M256 337.06C238.93 337.06 224 326.40 224 309.33V277.33H288V309.33C288 326.40 273.06 337.06 256 337.06M256 337.06" />
      </SvgIcon>
    );
  })
);

ShieldLock.displayName = 'ShieldLock';

export { ShieldLock };
export type { IconComponentProps } from '../types';
