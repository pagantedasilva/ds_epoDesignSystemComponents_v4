/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CropPortrait = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CropPortraitIcon" ref={ref} {...props}>
        <path d="M363.09 107.09V404.90H148.90V107.09zM363.09 448C385.92 448 404.90 427.94 404.90 404.90V107.09C404.90 84.05 385.92 64 363.09 64H148.90A42.66 42.66 0 0 0 107.09 107.09V404.90C107.09 427.94 125.86 448 148.90 448zM363.09 448" />
      </SvgIcon>
    );
  })
);

CropPortrait.displayName = 'CropPortrait';

export { CropPortrait };
export type { IconComponentProps } from '../types';
