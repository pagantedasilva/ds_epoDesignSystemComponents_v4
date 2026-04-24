/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArrowBack = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArrowBackIcon" ref={ref} {...props}>
        <path d="M427.09 276.69V234.88H166.82L286.08 114.77L256 85.12L84.90 255.78L256 426.88L285.86 396.8L167.04 276.69zM427.09 276.69" />
      </SvgIcon>
    );
  })
);

ArrowBack.displayName = 'ArrowBack';

export { ArrowBack };
export type { IconComponentProps } from '../types';
