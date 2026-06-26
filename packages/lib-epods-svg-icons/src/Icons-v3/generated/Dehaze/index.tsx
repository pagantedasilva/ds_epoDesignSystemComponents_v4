/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Dehaze = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DehazeIcon" ref={ref} {...props}>
        <path d="M43.09 395.09H468.90V352H43.09zM43.09 288H468.90V244.90H43.09zM43.09 180.90H468.90V139.09H43.09zM43.09 180.90" />
      </SvgIcon>
    );
  })
);

Dehaze.displayName = 'Dehaze';

export { Dehaze };
export type { IconComponentProps } from '../types';
