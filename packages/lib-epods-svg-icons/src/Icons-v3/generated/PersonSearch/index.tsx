/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PersonSearch = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PersonSearchIcon" ref={ref} {...props}>
        <path d="M326.4 292.26A95.57 95.57 0 0 0 407.46 145.06L473.6 78.93L443.73 49.06L377.17 114.77A95.78 95.78 0 0 0 230.4 196.26C230.4 249.59 273.06 292.26 326.4 292.26M326.4 249.59A53.33 53.33 0 1 1 326.4 142.93A53.33 53.33 0 0 1 326.4 249.59M209.06 462.93A85.33 85.33 0 0 0 276.90 325.75A128 128 0 0 1 228.48 294.39L209.06 292.26A85.33 85.33 0 1 0 209.06 462.93M38.4 121.59V164.26C38.4 209.49 108.8 246.61 198.4 249.59A140.8 140.8 0 0 1 209.06 121.59zM38.4 121.59" />
      </SvgIcon>
    );
  })
);

PersonSearch.displayName = 'PersonSearch';

export { PersonSearch };
export type { IconComponentProps } from '../types';
