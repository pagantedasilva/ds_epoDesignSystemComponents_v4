/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ErrorOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ErrorOutlineIcon" ref={ref} {...props}>
        <path d="M256 84.90C349.86 84.90 427.09 161.91 427.09 255.99S349.86 427.09 256 427.09S84.90 349.86 84.90 255.99S162.13 84.90 256 84.90M256 468.90A212.48 212.48 0 0 0 468.90 255.99A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 255.99A212.48 212.48 0 0 0 256 468.90M235.09 363.09H276.90V235.09H235.09zM235.09 191.99H276.90V148.90H235.09zM235.09 191.99" />
      </SvgIcon>
    );
  })
);

ErrorOutline.displayName = 'ErrorOutline';

export { ErrorOutline };
export type { IconComponentProps } from '../types';
