/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Person = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PersonIcon" ref={ref} {...props}>
        <path d="M256 212.90C312.96 212.90 427.09 185.17 427.09 128V84.90H84.90V128C84.90 184.96 199.04 212.90 256 212.90M256 256A85.33 85.33 0 0 0 171.09 340.90C171.09 387.84 209.06 427.09 256 427.09S340.90 388.05 340.90 340.90S302.93 256 256 256M256 256" />
      </SvgIcon>
    );
  })
);

Person.displayName = 'Person';

export { Person };
export type { IconComponentProps } from '../types';
