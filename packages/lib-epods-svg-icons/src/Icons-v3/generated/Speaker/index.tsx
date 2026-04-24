/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Speaker = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SpeakerIcon" ref={ref} {...props}>
        <path d="M256 256C290.98 256 320 226.98 320 192S290.98 128 256 128S192 157.01 192 192S221.01 256 256 256M256 84.90A107.09 107.09 0 1 1 255.78 299.30A107.09 107.09 0 0 1 256 84.90M256 427.09C232.10 427.09 212.90 407.04 212.90 384S232.10 340.90 256 340.90C279.04 340.90 299.09 360.96 299.09 384S279.04 427.09 256 427.09M363.09 468.90C385.92 468.90 404.90 449.92 404.90 427.09V84.90C404.90 62.08 385.92 43.09 363.09 43.09H148.90A42.66 42.66 0 0 0 107.09 84.90V427.09C107.09 449.92 126.08 468.90 148.90 468.90zM363.09 468.90" />
      </SvgIcon>
    );
  })
);

Speaker.displayName = 'Speaker';

export { Speaker };
export type { IconComponentProps } from '../types';
