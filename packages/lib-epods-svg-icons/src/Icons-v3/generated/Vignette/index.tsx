/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Vignette = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VignetteIcon" ref={ref} {...props}>
        <path d="M256 128C349.86 128 427.09 184.96 427.09 256S349.86 384 256 384S84.90 327.04 84.90 256S162.13 128 256 128M448 448C471.04 448 491.09 427.94 491.09 404.90V107.09C491.09 84.05 471.04 64 448 64H64A43.94 43.94 0 0 0 20.90 107.09V404.90C20.90 427.94 40.96 448 64 448zM448 448" />
      </SvgIcon>
    );
  })
);

Vignette.displayName = 'Vignette';

export { Vignette };
export type { IconComponentProps } from '../types';
