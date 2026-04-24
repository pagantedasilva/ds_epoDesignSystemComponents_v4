/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AccountStar = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountStarIcon" ref={ref} {...props}>
        <path d="M320 213.33C263.04 213.33 149.33 184.96 149.33 128V85.33H490.66V128C490.66 184.96 376.96 213.33 320 213.33M320 256A85.33 85.33 0 1 1 320 426.66A85.33 85.33 0 0 1 320 256M106.66 228.69L158.93 196.90L145.06 256.64L192 297.17L130.13 302.29L106.66 358.61L82.56 302.29L21.33 296.96L67.84 256.85L53.33 196.90zM106.66 228.69" />
      </SvgIcon>
    );
  })
);

AccountStar.displayName = 'AccountStar';

export { AccountStar };
export type { IconComponentProps } from '../types';
