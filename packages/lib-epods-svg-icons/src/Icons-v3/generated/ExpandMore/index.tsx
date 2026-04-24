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
        <path d="M354.13 334.93L384 305.06L256 177.06L128 305.06L157.86 334.93L256 236.8zM354.13 334.93" />
      </SvgIcon>
    );
  })
);

ExpandMore.displayName = 'ExpandMore';

export { ExpandMore };
export type { IconComponentProps } from '../types';
