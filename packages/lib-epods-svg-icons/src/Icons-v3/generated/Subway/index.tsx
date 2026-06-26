/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Subway = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SubwayIcon" ref={ref} {...props}>
        <path d="M384 172.8V320C384 375.89 327.04 384 256 384C192 384 128 375.89 128 320V172.8A55.46 55.46 0 0 1 184.10 116.90L160 93.01V84.90H196.05L228.05 116.90H288L320 84.90H352V93.01L328.10 116.90A55.46 55.46 0 0 1 384 173.01M379.94 452.26A132.26 132.26 0 0 0 468.90 323.20V43.30H43.09V322.98A132.26 132.26 0 0 0 132.05 452.26C170.02 467.2 215.89 469.33 256 469.33S341.97 467.2 379.94 452.26M149.97 320H363.09V212.90H149.97zM160 171.09C160 183.04 168.96 192 180.90 192A21.33 21.33 0 0 0 203.09 171.09C203.09 158.93 193.06 148.90 180.90 148.90A21.33 21.33 0 0 0 160 171.09M308.90 171.09A21.33 21.33 0 0 0 331.09 192C343.04 192 352 183.04 352 171.09A21.33 21.33 0 0 0 331.09 148.90C318.93 148.90 308.90 158.93 308.90 171.09M308.90 171.09" />
      </SvgIcon>
    );
  })
);

Subway.displayName = 'Subway';

export { Subway };
export type { IconComponentProps } from '../types';
