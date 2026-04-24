/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ZoomIn = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ZoomInIcon" ref={ref} {...props}>
        <path d="M261.31 293.33H218.21V250.24H197.31V293.33H154.21V314.24H197.31V357.33H218.21V314.24H261.31zM208.40 207.14A96 96 0 1 1 208.40 399.14A96 96 0 0 1 208.40 207.14M336.40 207.14L442.21 101.33L410.21 69.33L304.40 175.14V192.21L298.21 198.18A136.53 136.53 0 0 0 208.40 165.33A138.66 138.66 0 1 0 313.36 213.33L319.33 207.14zM336.40 207.14" />
      </SvgIcon>
    );
  })
);

ZoomIn.displayName = 'ZoomIn';

export { ZoomIn };
export type { IconComponentProps } from '../types';
