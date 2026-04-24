/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PhotoFilter = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PhotoFilterIcon" ref={ref} {...props}>
        <path d="M283.09 283.09L340.90 256L283.09 228.90L256 171.09L228.90 228.90L171.09 256L228.90 283.09L256 340.90zM363.09 299.09L343.04 343.04L299.09 363.09L343.04 382.93L363.09 427.09L382.93 382.93L427.09 363.09L382.93 343.04zM405.97 299.09H448V107.09C448 84.05 428.8 64 405.97 64H107.09A43.94 43.94 0 0 0 64 107.09V404.90C64 427.94 84.05 448 107.09 448H299.09V404.90H107.09V107.09H405.97zM405.97 299.09" />
      </SvgIcon>
    );
  })
);

PhotoFilter.displayName = 'PhotoFilter';

export { PhotoFilter };
export type { IconComponentProps } from '../types';
