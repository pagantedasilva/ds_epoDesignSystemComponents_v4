/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Tag = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TagIcon" ref={ref} {...props}>
        <path d="M117.36 362.63A32 32 0 1 0 117.36 426.63A32 32 0 0 0 117.36 362.63M456.78 264.92L264.78 456.92A42.66 42.66 0 0 1 234.70 469.29H85.36A42.66 42.66 0 0 1 42.70 426.63V277.29C42.70 265.56 47.39 254.89 55.28 247.21L247.07 55.21A42.66 42.66 0 0 1 307.44 55.21L456.78 204.55A42.66 42.66 0 0 1 456.78 264.92M456.78 264.92" />
      </SvgIcon>
    );
  })
);

Tag.displayName = 'Tag';

export { Tag };
export type { IconComponentProps } from '../types';
