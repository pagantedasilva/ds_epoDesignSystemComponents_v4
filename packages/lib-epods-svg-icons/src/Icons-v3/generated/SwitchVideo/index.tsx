/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SwitchVideo = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SwitchVideoIcon" ref={ref} {...props}>
        <path d="M276.90 180.90L352 256L276.90 331.09V276.90H148.90V331.09L75.09 256L148.90 180.90V235.09H276.90zM384 308.90L468.90 395.09V116.90L384 203.09V128C384 116.05 375.04 107.09 363.09 107.09H64A20.48 20.48 0 0 0 43.09 128V384C43.09 395.94 52.05 404.90 64 404.90H363.09C375.04 404.90 384 395.94 384 384zM384 308.90" />
      </SvgIcon>
    );
  })
);

SwitchVideo.displayName = 'SwitchVideo';

export { SwitchVideo };
export type { IconComponentProps } from '../types';
