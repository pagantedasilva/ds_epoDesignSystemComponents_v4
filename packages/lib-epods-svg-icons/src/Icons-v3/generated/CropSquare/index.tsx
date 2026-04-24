/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CropSquare = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CropSquareIcon" ref={ref} {...props}>
        <path d="M384 128V384H128V128zM384 427.09C407.04 427.09 427.09 407.04 427.09 384V128C427.09 104.96 407.04 84.90 384 84.90H128A43.94 43.94 0 0 0 84.90 128V384C84.90 407.04 104.96 427.09 128 427.09zM384 427.09" />
      </SvgIcon>
    );
  })
);

CropSquare.displayName = 'CropSquare';

export { CropSquare };
export type { IconComponentProps } from '../types';
