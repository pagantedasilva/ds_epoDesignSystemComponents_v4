/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Phone = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PhoneIcon" ref={ref} {...props}>
        <path d="M140.8 282.02A330.66 330.66 0 0 1 282.02 141.01L328.95 187.94A21.33 21.33 0 0 0 350.93 193.06C375.04 184.96 401.06 180.90 427.09 180.90C439.04 180.90 448 171.94 448 160V84.90C448 72.96 439.04 64 427.09 64A363.52 363.52 0 0 0 64 427.09C64 439.04 72.96 448 84.90 448H160C171.94 448 180.90 439.04 180.90 427.09Q180.90 386.77 193.06 350.93C195.2 343.89 193.92 334.93 187.94 328.96zM140.8 282.02" />
      </SvgIcon>
    );
  })
);

Phone.displayName = 'Phone';

export { Phone };
export type { IconComponentProps } from '../types';
