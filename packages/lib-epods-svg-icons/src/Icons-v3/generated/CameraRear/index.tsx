/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CameraRear = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CameraRearIcon" ref={ref} {...props}>
        <path d="M256.00 384C279.04 384 298.02 404.05 298.02 427.09C298.02 449.92 278.82 468.90 256.00 468.90C232.96 468.90 212.90 449.92 212.90 427.09C212.90 404.05 232.10 384 256.00 384M363.09 512C385.92 512 404.90 491.94 404.90 468.90V171.09C404.90 148.05 385.92 128 363.09 128H212.90L276.90 64L212.90 0V43.09H107.09V84.90H212.90V128H148.90A42.66 42.66 0 0 0 107.09 171.09V468.90C107.09 491.94 125.86 512 148.90 512zM299.09 84.90H404.90V43.09H299.09zM299.09 84.90" />
      </SvgIcon>
    );
  })
);

CameraRear.displayName = 'CameraRear';

export { CameraRear };
export type { IconComponentProps } from '../types';
