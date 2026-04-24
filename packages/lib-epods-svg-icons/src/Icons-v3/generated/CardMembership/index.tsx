/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CardMembership = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CardMembershipIcon" ref={ref} {...props}>
        <path d="M427.09 299.09V427.09H84.90V299.09zM427.09 192V235.09H84.90V192zM427.09 468.90C450.98 468.90 468.90 450.98 468.90 427.09V192C468.90 167.89 450.98 148.90 427.09 148.90H340.90V43.09L256 84.90L171.09 43.09V148.90H84.90C61.01 148.90 43.09 168.10 43.09 192V427.09C43.09 450.98 61.01 468.90 84.90 468.90zM427.09 468.90" />
      </SvgIcon>
    );
  })
);

CardMembership.displayName = 'CardMembership';

export { CardMembership };
export type { IconComponentProps } from '../types';
