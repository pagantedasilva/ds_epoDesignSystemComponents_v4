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
        <path d="M42.66 256L256 448L469.33 256H405.33V85.33H106.66V256zM256 128L271.36 142.08C326.4 192 362.66 224.85 362.66 265.17A57.6 57.6 0 0 1 304 323.84A64 64 0 0 1 256 301.44A64 64 0 0 1 208 323.84A57.6 57.6 0 0 1 149.33 265.17C149.33 224.64 185.6 192 240.64 142.08zM256 128" />
      </SvgIcon>
    );
  })
);

HomeHeart.displayName = 'HomeHeart';

export { HomeHeart };
export type { IconComponentProps } from '../types';
