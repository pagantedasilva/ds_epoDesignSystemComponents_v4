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
        <path d="M256 340.90L384 212.90L354.13 183.04L256 281.17L157.86 183.04L128 212.90zM256 340.90" />
      </SvgIcon>
    );
  })
);

ExpandLess.displayName = 'ExpandLess';

export { ExpandLess };
export type { IconComponentProps } from '../types';
