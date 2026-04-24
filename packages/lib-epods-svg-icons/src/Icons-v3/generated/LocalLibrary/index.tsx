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
        <path d="M256 346.98C221.01 346.98 192 376 192 410.98S221.01 474.98 256 474.98S320 445.97 320 410.98S290.98 346.98 256 346.98M256 272.10A277.33 277.33 0 0 0 448 346.98V113.17A277.33 277.33 0 0 1 256 37.01A277.33 277.33 0 0 1 64 113.17V346.98A277.33 277.33 0 0 0 256 272.10M256 272.10" />
      </SvgIcon>
    );
  })
);

LocalLibrary.displayName = 'LocalLibrary';

export { LocalLibrary };
export type { IconComponentProps } from '../types';
