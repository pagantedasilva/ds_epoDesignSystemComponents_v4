/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Sort = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SortIcon" ref={ref} {...props}>
        <path d="M64 235.09V276.90H320V235.09zM64 384H448V340.90H64zM64 128V171.09H192V128zM64 128" />
      </SvgIcon>
    );
  })
);

Sort.displayName = 'Sort';

export { Sort };
export type { IconComponentProps } from '../types';
