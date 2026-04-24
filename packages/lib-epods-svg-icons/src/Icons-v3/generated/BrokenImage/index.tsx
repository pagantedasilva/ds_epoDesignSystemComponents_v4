/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const BrokenImage = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BrokenImageIcon" ref={ref} {...props}>
        <path d="M384 267.94L448 203.94V107.09C448 84.05 427.94 64 404.90 64H107.09A43.94 43.94 0 0 0 64 107.09V247.04L128 183.04L212.90 269.01L299.09 183.04zM448 404.90V264.96L384 328.96L299.09 242.98L212.90 328.96L128 243.20L64 308.05V404.90C64 427.94 84.05 448 107.09 448H404.90C427.94 448 448 427.94 448 404.90M448 404.90" />
      </SvgIcon>
    );
  })
);

BrokenImage.displayName = 'BrokenImage';

export { BrokenImage };
export type { IconComponentProps } from '../types';
