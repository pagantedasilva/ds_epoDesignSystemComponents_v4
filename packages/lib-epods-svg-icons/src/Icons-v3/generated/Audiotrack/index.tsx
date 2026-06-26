/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Audiotrack = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AudiotrackIcon" ref={ref} {...props}>
        <path d="M256 448H404.90V384H320V148.90H318.93A96 96 0 1 0 224 256Q240.85 256 256 250.02zM256 448" />
      </SvgIcon>
    );
  })
);

Audiotrack.displayName = 'Audiotrack';

export { Audiotrack };
export type { IconComponentProps } from '../types';
