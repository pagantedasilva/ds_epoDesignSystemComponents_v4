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
        <path d="M394.66 117.33L448 170.66V64H341.33zM394.66 117.33" />
      </SvgIcon>
    );
  })
);

TriangleDropdown.displayName = 'TriangleDropdown';

export { TriangleDropdown };
export type { IconComponentProps } from '../types';
