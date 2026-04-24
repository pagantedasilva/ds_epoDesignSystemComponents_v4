/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const BatteryChargingFull = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BatteryChargingFullIcon" ref={ref} {...props}>
        <path d="M235.09 84.90L320 244.90H276.90V363.09L192 203.09H235.09zM334.08 427.09C350.08 427.09 363.09 414.08 363.09 398.08V71.04C363.09 55.04 350.08 43.09 334.08 43.09H177.92C161.92 43.09 148.90 55.04 148.90 70.82V398.29C148.90 414.29 161.92 427.30 177.92 427.30H212.90V468.90H299.09V427.09zM334.08 427.09" />
      </SvgIcon>
    );
  })
);

BatteryChargingFull.displayName = 'BatteryChargingFull';

export { BatteryChargingFull };
export type { IconComponentProps } from '../types';
