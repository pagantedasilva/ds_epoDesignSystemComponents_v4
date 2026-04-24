/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Transform = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TransformIcon" ref={ref} {...props}>
        <path d="M212.90 340.90V384H340.90C363.94 384 384 363.94 384 340.90V212.90H340.90V340.90zM468.90 128H384V84.90H427.09L363.09 20.90L299.09 84.90H340.90V128H171.09A43.94 43.94 0 0 0 128 171.09V340.90H43.09V384H128V427.09H84.90L148.90 491.09L212.90 427.09H171.09V171.09H468.90zM468.90 128" />
      </SvgIcon>
    );
  })
);

Transform.displayName = 'Transform';

export { Transform };
export type { IconComponentProps } from '../types';
