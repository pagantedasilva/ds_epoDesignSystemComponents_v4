/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const KeyboardArrowRight = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="KeyboardArrowRightIcon" ref={ref} {...props}>
        <path d="M183.04 162.98L281.17 261.12L183.04 359.04L212.90 388.90L340.90 260.90L212.90 132.90zM183.04 162.98" />
      </SvgIcon>
    );
  })
);

KeyboardArrowRight.displayName = 'KeyboardArrowRight';

export { KeyboardArrowRight };
export type { IconComponentProps } from '../types';
