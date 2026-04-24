/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const GlobalTime = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="GlobalTimeIcon" ref={ref} {...props}>
        <path d="M256 469.33A213.33 213.33 0 0 1 256 42.66C304 42.66 348.37 58.87 384 85.33V143.35A170.66 170.66 0 1 0 414.08 319.99H459.52A213.33 213.33 0 0 1 256 469.33M242.77 361.59V240.42L135.25 188.79L156.58 164.90L274.77 221.22V361.59zM426.66 277.33V127.99H469.33V277.33zM426.66 85.33V42.66H469.33V85.33zM426.66 85.33" />
      </SvgIcon>
    );
  })
);

GlobalTime.displayName = 'GlobalTime';

export { GlobalTime };
export type { IconComponentProps } from '../types';
