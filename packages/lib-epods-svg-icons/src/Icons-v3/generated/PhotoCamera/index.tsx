/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PhotoCamera = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PhotoCameraIcon" ref={ref} {...props}>
        <path d="M256.00 128A107.09 107.09 0 1 1 255.78 342.40A107.09 107.09 0 0 1 256.00 128M192.00 448H320.00L359.04 406.18H427.09C449.92 406.18 468.90 386.13 468.90 363.09V107.09C468.90 84.05 449.92 64 427.09 64H84.90A42.66 42.66 0 0 0 43.09 107.09V363.09C43.09 386.13 62.08 406.18 84.90 406.18H153.17zM187.94 235.09C187.94 273.06 217.81 303.14 256.00 303.14C293.97 303.14 324.05 273.28 324.05 235.09C324.05 197.12 294.18 167.04 256.00 167.04A67.41 67.41 0 0 0 187.94 235.09M187.94 235.09" />
      </SvgIcon>
    );
  })
);

PhotoCamera.displayName = 'PhotoCamera';

export { PhotoCamera };
export type { IconComponentProps } from '../types';
