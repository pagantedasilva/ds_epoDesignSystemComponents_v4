/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Panorama = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PanoramaIcon" ref={ref} {...props}>
        <path d="M180.90 244.90L107.09 148.90H404.90L308.90 276.90L235.09 180.90zM491.09 128C491.09 104.96 471.04 84.90 448 84.90H64A43.94 43.94 0 0 0 20.90 128V384C20.90 407.04 40.96 427.09 64 427.09H448C471.04 427.09 491.09 407.04 491.09 384zM491.09 128" />
      </SvgIcon>
    );
  })
);

Panorama.displayName = 'Panorama';

export { Panorama };
export type { IconComponentProps } from '../types';
