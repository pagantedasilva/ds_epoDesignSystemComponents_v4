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
        <path d="M117.33 362.66A32 32 0 1 0 117.33 426.66A32 32 0 0 0 117.33 362.66M456.74 264.96L264.74 456.96A42.66 42.66 0 0 1 234.66 469.33H85.33A42.66 42.66 0 0 1 42.66 426.66V277.33C42.66 265.6 47.36 254.93 55.25 247.25L247.04 55.25A42.66 42.66 0 0 1 307.41 55.25L456.74 204.58A42.66 42.66 0 0 1 456.74 264.96M456.74 264.96" />
      </SvgIcon>
    );
  })
);

Tag.displayName = 'Tag';

export { Tag };
export type { IconComponentProps } from '../types';
