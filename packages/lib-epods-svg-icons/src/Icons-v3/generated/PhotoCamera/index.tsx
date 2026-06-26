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
        <path d="M256 148.90A107.09 107.09 0 1 1 255.78 363.30A107.09 107.09 0 0 1 256 148.90M192 468.90H320L359.04 427.09H427.09C449.92 427.09 468.90 407.04 468.90 384V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V384C43.09 407.04 62.08 427.09 84.90 427.09H153.17zM187.94 256C187.94 293.97 217.81 324.05 256 324.05C293.97 324.05 324.05 294.18 324.05 256C324.05 218.02 294.18 187.94 256 187.94A67.41 67.41 0 0 0 187.94 256M187.94 256" />
      </SvgIcon>
    );
  })
);

PhotoCamera.displayName = 'PhotoCamera';

export { PhotoCamera };
export type { IconComponentProps } from '../types';
