/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const TriangleDropdown = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TriangleDropdownIcon" ref={ref} {...props}>
        <path d="M256 256L309.33 309.33V202.66H202.66zM256 256" />
      </SvgIcon>
    );
  })
);

TriangleDropdown.displayName = 'TriangleDropdown';

export { TriangleDropdown };
export type { IconComponentProps } from '../types';
