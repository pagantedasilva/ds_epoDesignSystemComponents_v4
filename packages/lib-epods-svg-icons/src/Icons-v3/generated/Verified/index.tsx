/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Verified = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VerifiedIcon" ref={ref} {...props}>
        <path d="M490.66 256L438.61 315.52L445.86 394.24L368.85 411.73L328.32 480L256 448.85L183.46 480L143.14 411.73L66.34 394.66L73.38 315.73L21.33 256L73.38 196.48L66.13 117.54L143.14 100.05L183.68 32L256 63.36L328.53 32.21L368.85 100.26L445.65 117.76L438.61 196.69zM215.25 155.30L134.18 236.58L165.76 268.16L215.25 218.45L340.05 343.68L371.62 312.10zM215.25 155.30" />
      </SvgIcon>
    );
  })
);

Verified.displayName = 'Verified';

export { Verified };
export type { IconComponentProps } from '../types';
