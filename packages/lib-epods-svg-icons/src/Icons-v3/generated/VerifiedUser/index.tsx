/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const VerifiedUser = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VerifiedUserIcon" ref={ref} {...props}>
        <path d="M212.90 148.90L384 320L354.13 349.86L212.90 209.92L158.08 264.96L128 235.09zM256 491.09L448 404.90V276.90C448 158.93 366.08 48 256 20.90C145.92 48 64 158.93 64 276.90V404.90zM256 491.09" />
      </SvgIcon>
    );
  })
);

VerifiedUser.displayName = 'VerifiedUser';

export { VerifiedUser };
export type { IconComponentProps } from '../types';
