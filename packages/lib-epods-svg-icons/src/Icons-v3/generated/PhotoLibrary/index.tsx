/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PhotoLibrary = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PhotoLibraryIcon" ref={ref} {...props}>
        <path d="M43.09 384H84.90V84.90H384V43.09H84.90A42.66 42.66 0 0 0 43.09 84.90zM235.09 256L171.09 171.09H427.09L340.90 276.90L277.97 197.97zM468.90 171.09C468.90 148.05 449.92 128 427.09 128H171.09A43.94 43.94 0 0 0 128 171.09V427.09C128 449.92 148.05 468.90 171.09 468.90H427.09C449.92 468.90 468.90 449.92 468.90 427.09zM468.90 171.09" />
      </SvgIcon>
    );
  })
);

PhotoLibrary.displayName = 'PhotoLibrary';

export { PhotoLibrary };
export type { IconComponentProps } from '../types';
