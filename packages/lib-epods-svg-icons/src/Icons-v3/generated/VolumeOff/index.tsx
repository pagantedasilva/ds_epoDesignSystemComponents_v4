/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const VolumeOff = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VolumeOffIcon" ref={ref} {...props}>
        <path d="M256 427.09V337.06L211.2 381.86zM91.09 448L448 91.09L420.90 64L376.96 107.94A213.33 213.33 0 0 0 299.09 68.90V113.06A128 128 0 0 1 347.09 138.02L256 228.90V84.90L148.90 192H64V320H164.90L64 420.90zM404.90 256A147.2 147.2 0 0 1 299.09 398.93V443.09A190.93 190.93 0 0 0 426.02 167.04L394.02 200.10Q404.69 225.70 404.90 256.00M352 256.00Q352.21 248.74 350.93 243.20L299.09 295.04V341.97A96 96 0 0 0 352 256M352 256" />
      </SvgIcon>
    );
  })
);

VolumeOff.displayName = 'VolumeOff';

export { VolumeOff };
export type { IconComponentProps } from '../types';
