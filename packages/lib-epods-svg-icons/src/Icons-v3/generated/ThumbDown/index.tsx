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
        <path d="M404.90 469.54H491.09V213.54H404.90zM320 469.54C343.04 469.54 363.09 449.49 363.09 426.45V213.54C363.09 201.6 357.97 191.57 350.08 183.68L209.92 42.45L187.09 65.49Q177.92 74.24 177.92 87.46V94.50L199.04 192.64H64A42.66 42.66 0 0 0 20.90 234.45L21.97 236.58H20.90V277.54Q20.90 286.29 24.10 293.54L88.96 443.52C94.93 458.45 110.08 469.54 128 469.54zM320 469.54" />
      </SvgIcon>
    );
  })
);

ThumbDown.displayName = 'ThumbDown';

export { ThumbDown };
export type { IconComponentProps } from '../types';
