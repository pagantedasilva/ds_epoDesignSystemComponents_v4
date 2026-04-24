/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArrowDropDown = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArrowDropDownIcon" ref={ref} {...props}>
        <path d="M148.90 309.54H363.09L256 202.45zM148.90 309.54" />
      </SvgIcon>
    );
  })
);

ArrowDropDown.displayName = 'ArrowDropDown';

export { ArrowDropDown };
export type { IconComponentProps } from '../types';
