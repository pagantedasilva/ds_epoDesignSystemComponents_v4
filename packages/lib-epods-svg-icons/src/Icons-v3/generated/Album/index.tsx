/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Album = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AlbumIcon" ref={ref} {...props}>
        <path d="M256 276.90C267.94 276.90 276.90 267.94 276.90 256S267.94 235.09 256 235.09A20.48 20.48 0 0 0 235.09 256C235.09 267.94 244.05 276.90 256 276.90M256 160A96 96 0 1 1 256 352A96 96 0 0 1 256 160M256 468.90A212.48 212.48 0 0 0 468.90 256A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 256A212.48 212.48 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

Album.displayName = 'Album';

export { Album };
export type { IconComponentProps } from '../types';
