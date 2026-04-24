/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FiberPin = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FiberPinIcon" ref={ref} {...props}>
        <path d="M427.09 192V320H400V244.90L347.09 320H320V192H347.09V267.09L401.06 192zM267.09 192V320H235.09V192zM192 267.09V288C192 305.92 177.92 320 160 320H84.90V192H116.90V235.09H160C177.92 235.09 192 248.96 192 267.09M427.09 427.09C450.98 427.09 468.90 407.89 468.90 384V128C468.90 103.89 450.98 84.90 427.09 84.90H84.90C61.01 84.90 43.09 104.10 43.09 128V384C43.09 407.89 61.01 427.09 84.90 427.09zM116.90 288H160V267.09H116.90zM116.90 288" />
      </SvgIcon>
    );
  })
);

FiberPin.displayName = 'FiberPin';

export { FiberPin };
export type { IconComponentProps } from '../types';
