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
        <path d="M434.13 250.66L464 220.58L324.69 80L250.66 154.66L280.53 184.74L324.69 140.37zM197.33 154.66L261.33 90.66H48V133.33C48 180.48 124.37 218.66 218.66 218.66L259.2 216.53zM218.66 432A85.33 85.33 0 1 0 218.66 261.33A85.33 85.33 0 0 0 218.66 432M218.66 432" />
      </SvgIcon>
    );
  })
);

AccountCheck.displayName = 'AccountCheck';

export { AccountCheck };
export type { IconComponentProps } from '../types';
