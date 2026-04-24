/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PhotoAlbum = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PhotoAlbumIcon" ref={ref} {...props}>
        <path d="M128 107.09H384L302.08 215.89L238.08 133.97L192 189.01zM128 427.09V256.00L180.90 288.00L235.09 256.00V427.09zM384 468.90C407.04 468.90 427.09 449.92 427.09 427.09V84.90C427.09 62.08 407.04 43.09 384 43.09H128A42.66 42.66 0 0 0 84.90 84.90V427.09C84.90 449.92 104.96 468.90 128 468.90zM384 468.90" />
      </SvgIcon>
    );
  })
);

PhotoAlbum.displayName = 'PhotoAlbum';

export { PhotoAlbum };
export type { IconComponentProps } from '../types';
