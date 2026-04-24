/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SignOut = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SignOutIcon" ref={ref} {...props}>
        <path d="M362.66 341.33L332.58 311.25L366.29 277.33H192V234.66H366.29L332.58 200.96L362.66 170.66L448 256zM106.66 405.33H256V448H106.66A42.66 42.66 0 0 1 64 405.33V106.66C64 83.2 83.2 64 106.66 64H256V106.66H106.66zM106.66 405.33" />
      </SvgIcon>
    );
  })
);

SignOut.displayName = 'SignOut';

export { SignOut };
export type { IconComponentProps } from '../types';
