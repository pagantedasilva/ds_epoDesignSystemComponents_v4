/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Timelapse = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TimelapseIcon" ref={ref} {...props}>
        <path d="M256 84.90C349.86 84.90 427.09 161.91 427.09 255.99S349.86 427.09 256 427.09S84.90 349.86 84.90 255.99S162.13 84.90 256 84.90M256 468.90A212.48 212.48 0 0 0 468.90 255.99A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 255.99A212.48 212.48 0 0 0 256 468.90M346.02 346.02A126.72 126.72 0 0 0 347.09 165.97A128 128 0 0 0 165.97 165.97L256 255.99V383.99C289.06 383.99 321.06 371.2 346.02 346.02M346.02 346.02" />
      </SvgIcon>
    );
  })
);

Timelapse.displayName = 'Timelapse';

export { Timelapse };
export type { IconComponentProps } from '../types';
