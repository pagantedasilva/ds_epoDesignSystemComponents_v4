/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FontSize = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FontSizeIcon" ref={ref} {...props}>
        <path d="M298.66 85.33V362.66H192V426.66H469.33V362.66H362.66V85.33zM106.66 85.33V256H42.66V320H234.66V256H170.66V85.33zM106.66 85.33" />
      </SvgIcon>
    );
  })
);

FontSize.displayName = 'FontSize';

export { FontSize };
export type { IconComponentProps } from '../types';
