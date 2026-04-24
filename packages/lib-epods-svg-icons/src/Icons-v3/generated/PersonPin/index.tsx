/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PersonPin = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PersonPinIcon" ref={ref} {...props}>
        <path d="M384 182.18V201.17C384 244.05 299.09 267.09 256 267.09S128 244.05 128 200.95V182.18zM256 410.02A57.6 57.6 0 0 1 197.97 351.99C197.97 319.99 224 295.03 256 295.03S314.02 319.99 314.02 351.99S288 410.02 256 410.02M404.90 479.99C427.94 479.99 448 461.01 448 438.18V139.09C448 116.05 427.94 95.99 404.90 95.99H320L256 31.99L192 95.99H107.09A43.30 43.30 0 0 0 64 139.09V438.18A42.66 42.66 0 0 0 107.09 479.99zM404.90 479.99" />
      </SvgIcon>
    );
  })
);

PersonPin.displayName = 'PersonPin';

export { PersonPin };
export type { IconComponentProps } from '../types';
