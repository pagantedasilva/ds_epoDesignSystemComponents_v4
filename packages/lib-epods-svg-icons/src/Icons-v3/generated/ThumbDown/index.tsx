/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ThumbDown = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ThumbDownIcon" ref={ref} {...props}>
        <path d="M404.90 448H491.09V192H404.90zM320 448C343.04 448 363.09 427.94 363.09 404.90V192C363.09 180.05 357.97 170.02 350.08 162.13L209.92 20.90L187.09 43.94Q177.92 52.69 177.92 65.92V72.96L199.04 171.09H64A42.66 42.66 0 0 0 20.90 212.90L21.97 215.04H20.90V256Q20.90 264.74 24.10 272L88.96 421.97C94.93 436.90 110.08 448 128 448zM320 448" />
      </SvgIcon>
    );
  })
);

ThumbDown.displayName = 'ThumbDown';

export { ThumbDown };
export type { IconComponentProps } from '../types';
