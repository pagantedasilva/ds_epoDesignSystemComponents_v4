/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArtTrack = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArtTrackIcon" ref={ref} {...props}>
        <path d="M224.00 192L176.00 256L139.09 208L112.00 240L75.09 192zM256.00 320V192C256.00 168.96 235.94 148.90 212.90 148.90H84.90A42.66 42.66 0 0 0 43.09 192V320C43.09 343.04 62.08 363.09 84.90 363.09H212.90C235.94 363.09 256.00 343.04 256.00 320M299.09 148.90V192H468.90V148.90zM468.90 363.09V320H299.09V363.09zM468.90 235.09H299.09V276.90H468.90zM468.90 235.09" />
      </SvgIcon>
    );
  })
);

ArtTrack.displayName = 'ArtTrack';

export { ArtTrack };
export type { IconComponentProps } from '../types';
