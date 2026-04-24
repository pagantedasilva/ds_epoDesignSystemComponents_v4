/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const VideoLibrary = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VideoLibraryIcon" ref={ref} {...props}>
        <path d="M256 203.09L384 299.09L256 395.09zM427.09 468.90C449.92 468.90 468.90 449.92 468.90 427.09V171.09C468.90 148.05 449.92 128 427.09 128H171.09A43.94 43.94 0 0 0 128 171.09V427.09C128 449.92 148.05 468.90 171.09 468.90zM84.90 384V84.90H384V43.09H84.90A42.66 42.66 0 0 0 43.09 84.90V384zM84.90 384" />
      </SvgIcon>
    );
  })
);

VideoLibrary.displayName = 'VideoLibrary';

export { VideoLibrary };
export type { IconComponentProps } from '../types';
