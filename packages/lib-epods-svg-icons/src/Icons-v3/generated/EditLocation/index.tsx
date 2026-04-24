/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const EditLocation = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="EditLocationIcon" ref={ref} {...props}>
        <path d="M317.86 350.93A7.89 7.89 0 0 1 317.86 362.02L298.02 382.08A7.89 7.89 0 0 1 286.93 382.08L272 367.14L302.93 336zM223.14 256L294.18 327.04L263.25 357.97L192 286.93V256zM256 468.90A149.33 149.33 0 0 0 404.90 320C404.90 208 256 43.09 256 43.09S107.09 208 107.09 320A149.33 149.33 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

EditLocation.displayName = 'EditLocation';

export { EditLocation };
export type { IconComponentProps } from '../types';
