/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const BrightnessLow = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BrightnessLowIcon" ref={ref} {...props}>
        <path d="M256 128C327.04 128 384 184.96 384 256S327.04 384 256 384S128 327.04 128 256S184.96 128 256 128M427.09 184.96V84.90H326.82L256 14.93L184.96 84.90H84.90V185.17L14.93 256L84.90 327.04V427.09H185.17L256 497.06L327.04 427.09H427.09V326.82L497.06 256zM427.09 184.96" />
      </SvgIcon>
    );
  })
);

BrightnessLow.displayName = 'BrightnessLow';

export { BrightnessLow };
export type { IconComponentProps } from '../types';
