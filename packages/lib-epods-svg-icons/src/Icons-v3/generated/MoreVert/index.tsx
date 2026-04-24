/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MoreVert = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MoreVertIcon" ref={ref} {...props}>
        <path d="M256 171.09C279.04 171.09 299.09 151.03 299.09 128S279.04 84.90 256 84.90A43.94 43.94 0 0 0 212.90 128C212.90 151.03 232.96 171.09 256 171.09M256 299.09C279.04 299.09 299.09 279.04 299.09 256S279.04 212.90 256 212.90A43.94 43.94 0 0 0 212.90 256C212.90 279.04 232.96 299.09 256 299.09M256 340.90A43.94 43.94 0 0 0 212.90 384C212.90 407.04 232.96 427.09 256 427.09S299.09 407.04 299.09 384S279.04 340.90 256 340.90M256 340.90" />
      </SvgIcon>
    );
  })
);

MoreVert.displayName = 'MoreVert';

export { MoreVert };
export type { IconComponentProps } from '../types';
