/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CameraFront = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CameraFrontIcon" ref={ref} {...props}>
        <path d="M148.90 468.90V244.90C148.90 281.17 219.94 299.09 256.00 299.09S363.09 280.96 363.09 244.90V468.90zM363.09 512C385.92 512 404.90 491.94 404.90 468.90V171.09C404.90 148.05 385.92 128 363.09 128H212.90L276.90 64L212.90 0V43.09H107.09V84.90H212.90V128H148.90A42.66 42.66 0 0 0 107.09 171.09V468.90C107.09 491.94 125.86 512 148.90 512zM256.00 340.90A42.66 42.66 0 0 0 213.97 384C213.97 407.04 233.17 427.09 256.00 427.09C279.04 427.09 299.09 407.04 299.09 384S279.04 340.90 256.00 340.90M299.09 84.90H404.90V43.09H299.09zM299.09 84.90" />
      </SvgIcon>
    );
  })
);

CameraFront.displayName = 'CameraFront';

export { CameraFront };
export type { IconComponentProps } from '../types';
