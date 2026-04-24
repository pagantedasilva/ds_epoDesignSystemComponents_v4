/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FlipToFront = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FlipToFrontIcon" ref={ref} {...props}>
        <path d="M148.90 64V107.09H192V64zM235.09 64V107.09H276.90V64zM404.90 192V404.90H192V192zM404.90 448C427.94 448 448 427.94 448 404.90V192C448 168.96 427.94 148.90 404.90 148.90H192A43.30 43.30 0 0 0 148.90 192V404.90C148.90 427.94 168.10 448 192 448zM320 64V107.09H363.09V64zM64 320V363.09H107.09V320zM107.09 64A43.30 43.30 0 0 0 64 107.09H107.09zM64 148.90V192H107.09V148.90zM64 235.09V276.90H107.09V235.09zM64 235.09" />
      </SvgIcon>
    );
  })
);

FlipToFront.displayName = 'FlipToFront';

export { FlipToFront };
export type { IconComponentProps } from '../types';
