/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Videocam = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VideocamIcon" ref={ref} {...props}>
        <path d="M363.09 288L448.00 372.90V139.09L363.09 224V148.90A21.33 21.33 0 0 0 340.90 128H84.90A20.48 20.48 0 0 0 64.00 148.90V363.09C64.00 375.04 72.96 384 84.90 384H340.90A21.33 21.33 0 0 0 363.09 363.09zM363.09 288" />
      </SvgIcon>
    );
  })
);

Videocam.displayName = 'Videocam';

export { Videocam };
export type { IconComponentProps } from '../types';
