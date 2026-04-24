/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Crop = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CropIcon" ref={ref} {...props}>
        <path d="M148.90 148.90H491.09V107.09H404.90V20.90H363.09V107.09H148.90A42.66 42.66 0 0 0 107.09 148.90V363.09H20.90V404.90H107.09V491.09H148.90zM363.09 192V363.09H192V404.90H363.09C385.92 404.90 404.90 385.92 404.90 363.09V192zM363.09 192" />
      </SvgIcon>
    );
  })
);

Crop.displayName = 'Crop';

export { Crop };
export type { IconComponentProps } from '../types';
