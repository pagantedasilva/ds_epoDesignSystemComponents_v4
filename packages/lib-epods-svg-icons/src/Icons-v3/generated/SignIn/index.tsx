/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SignIn = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SignInIcon" ref={ref} {...props}>
        <path d="M234.66 362.66L204.8 332.8L260.26 277.33H42.66V234.66H260.26L204.8 179.20L234.66 149.33L341.33 256zM426.66 106.66H256V64H426.66A42.66 42.66 0 0 1 469.33 106.66V405.33A42.66 42.66 0 0 1 426.66 448H256V405.33H426.66zM426.66 106.66" />
      </SvgIcon>
    );
  })
);

SignIn.displayName = 'SignIn';

export { SignIn };
export type { IconComponentProps } from '../types';
