/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FilterList = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FilterListIcon" ref={ref} {...props}>
        <path d="M128 235.09V276.90H384V235.09zM64 384H448V340.90H64zM212.90 128V171.09H299.09V128zM212.90 128" />
      </SvgIcon>
    );
  })
);

FilterList.displayName = 'FilterList';

export { FilterList };
export type { IconComponentProps } from '../types';
