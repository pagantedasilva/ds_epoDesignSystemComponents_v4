/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SkipNext = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SkipNextIcon" ref={ref} {...props}>
        <path d="M340.90 384H384V128H340.90zM128 128V384L308.90 256zM128 128" />
      </SvgIcon>
    );
  })
);

SkipNext.displayName = 'SkipNext';

export { SkipNext };
export type { IconComponentProps } from '../types';
