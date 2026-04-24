/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const HomeHeart = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="HomeHeartIcon" ref={ref} {...props}>
        <path d="M42.66 245.33L256 437.33L469.33 245.33H405.33V74.66H106.66V245.33zM256 117.33L271.36 131.41C326.4 181.33 362.66 214.18 362.66 254.50A57.6 57.6 0 0 1 304 313.17A64 64 0 0 1 256 290.77A64 64 0 0 1 208 313.17A57.6 57.6 0 0 1 149.33 254.50C149.33 213.97 185.6 181.33 240.64 131.41zM256 117.33" />
      </SvgIcon>
    );
  })
);

HomeHeart.displayName = 'HomeHeart';

export { HomeHeart };
export type { IconComponentProps } from '../types';
