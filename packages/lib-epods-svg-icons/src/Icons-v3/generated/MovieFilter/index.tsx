/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MovieFilter = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MovieFilterIcon" ref={ref} {...props}>
        <path d="M360.96 257.06L404.90 276.90L360.96 296.96L340.90 340.90L321.06 296.96L276.90 276.90L321.06 257.06L340.90 212.90zM240.00 187.09L299.09 212.90L240.00 240L212.90 299.09L187.09 240L128.00 212.90L187.09 187.09L212.90 128zM384.00 427.09H468.90V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V384C43.09 407.04 62.08 427.09 84.90 427.09H107.09L148.90 363.09H212.90L171.09 427.09H212.90L256.00 363.09H320.00L276.90 427.09H320.00L363.09 363.09H427.09zM384.00 427.09" />
      </SvgIcon>
    );
  })
);

MovieFilter.displayName = 'MovieFilter';

export { MovieFilter };
export type { IconComponentProps } from '../types';
