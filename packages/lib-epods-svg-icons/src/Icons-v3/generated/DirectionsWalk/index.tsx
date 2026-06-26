/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DirectionsWalk = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DirectionsWalkIcon" ref={ref} {...props}>
        <path d="M209.06 322.13L148.90 20.69H194.13L232.96 192L276.90 148.90V20.90H320V180.90L275.2 224L288 288A155.73 155.73 0 0 1 404.90 235.09V276.90A104.53 104.53 0 0 0 314.02 328.96L292.05 363.09C283.09 375.89 270.93 384 256 384C250.02 384 244.90 381.86 238.93 381.86L128 334.93V235.09H171.09V306.98zM288 395.09A42.66 42.66 0 0 0 244.90 436.90C244.90 459.94 264.96 480 288 480S331.09 459.94 331.09 436.90C331.09 414.08 311.04 395.09 288 395.09M288 395.09" />
      </SvgIcon>
    );
  })
);

DirectionsWalk.displayName = 'DirectionsWalk';

export { DirectionsWalk };
export type { IconComponentProps } from '../types';
