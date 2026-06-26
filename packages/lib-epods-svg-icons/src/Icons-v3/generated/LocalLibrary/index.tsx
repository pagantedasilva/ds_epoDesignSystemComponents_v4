/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LocalLibrary = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LocalLibraryIcon" ref={ref} {...props}>
        <path d="M256 340.90C221.01 340.90 192 369.92 192 404.90S221.01 468.90 256 468.90S320 439.89 320 404.90S290.98 340.90 256 340.90M256 266.02A277.33 277.33 0 0 0 448 340.90V107.09A277.33 277.33 0 0 1 256 30.93A277.33 277.33 0 0 1 64 107.09V340.90A277.33 277.33 0 0 0 256 266.02M256 266.02" />
      </SvgIcon>
    );
  })
);

LocalLibrary.displayName = 'LocalLibrary';

export { LocalLibrary };
export type { IconComponentProps } from '../types';
