/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SpeakerGroup = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SpeakerGroupIcon" ref={ref} {...props}>
        <path d="M128 404.90V64H340.90V20.90H128A43.30 43.30 0 0 0 84.90 64V404.90zM244.90 244.90A55.46 55.46 0 0 0 299.09 299.09A54.18 54.18 0 0 0 352 244.90A53.33 53.33 0 0 0 299.09 192A54.18 54.18 0 0 0 244.90 244.90M299.09 160C346.02 160 384 197.97 384 244.90S346.02 331.09 299.09 331.09A86.61 86.61 0 0 1 212.90 244.90C212.90 197.97 251.94 160 299.09 160M299.09 448C276.05 448 256 428.8 256 404.90S276.05 363.09 299.09 363.09C321.92 363.09 340.90 381.01 340.90 404.90A42.66 42.66 0 0 1 299.09 448M388.05 491.09C408.96 491.09 427.09 472.96 427.09 452.05V144.85C427.09 123.94 408.96 107.09 388.05 107.09H208.85C187.94 107.09 171.09 124.16 171.09 145.06V452.05C171.09 472.96 188.16 491.09 209.06 491.09zM388.05 491.09" />
      </SvgIcon>
    );
  })
);

SpeakerGroup.displayName = 'SpeakerGroup';

export { SpeakerGroup };
export type { IconComponentProps } from '../types';
