/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PersonAdd = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PersonAddIcon" ref={ref} {...props}>
        <path d="M320 212.90C376.96 212.90 491.09 185.17 491.09 128V84.90H148.90V128C148.90 184.96 263.04 212.90 320 212.90M128 299.09H192V256H128V192H84.90V256H20.90V299.09H84.90V363.09H128zM320 256A85.33 85.33 0 0 0 235.09 340.90C235.09 387.84 273.06 427.09 320 427.09S404.90 388.05 404.90 340.90S366.93 256 320 256M320 256" />
      </SvgIcon>
    );
  })
);

PersonAdd.displayName = 'PersonAdd';

export { PersonAdd };
export type { IconComponentProps } from '../types';
