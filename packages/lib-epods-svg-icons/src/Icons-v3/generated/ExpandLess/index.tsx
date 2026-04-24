/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ExpandLess = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ExpandLessIcon" ref={ref} {...props}>
        <path d="M256 334.93L384 206.93L354.13 177.06L256 275.2L157.86 177.06L128 206.93zM256 334.93" />
      </SvgIcon>
    );
  })
);

ExpandLess.displayName = 'ExpandLess';

export { ExpandLess };
export type { IconComponentProps } from '../types';
