/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PlayForWork = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PlayForWorkIcon" ref={ref} {...props}>
        <path d="M128 224H171.09A84.90 84.90 0 1 1 340.90 224H384C384 153.17 327.04 96 256 96S128 153.17 128 224M235.09 416H276.90V297.17H352L256 200.96L160 296.96H235.09zM235.09 416" />
      </SvgIcon>
    );
  })
);

PlayForWork.displayName = 'PlayForWork';

export { PlayForWork };
export type { IconComponentProps } from '../types';
