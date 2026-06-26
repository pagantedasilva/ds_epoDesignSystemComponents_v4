/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ExpandMore = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ExpandMoreIcon" ref={ref} {...props}>
        <path d="M354.13 328.96L384 299.09L256 171.09L128 299.09L157.86 328.96L256 230.82zM354.13 328.96" />
      </SvgIcon>
    );
  })
);

ExpandMore.displayName = 'ExpandMore';

export { ExpandMore };
export type { IconComponentProps } from '../types';
