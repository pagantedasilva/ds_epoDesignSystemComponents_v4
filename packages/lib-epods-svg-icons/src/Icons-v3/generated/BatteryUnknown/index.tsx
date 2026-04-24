/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const BatteryUnknown = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BatteryUnknownIcon" ref={ref} {...props}>
        <path d="M305.06 241.06C314.02 250.02 320 263.04 320 276.90C320 311.89 290.98 340.90 256 340.90S192 311.89 192 276.90H224C224 295.04 238.08 308.90 256 308.90S288 295.04 288 276.90Q288 263.68 279.04 254.93L258.98 235.09A64 64 0 0 1 238.93 192H273.06C273.06 202.02 280.95 215.89 290.98 226.13C296.95 232.10 305.06 241.06 305.06 241.06M276.05 129.06V170.02H235.94V129.06zM334.08 427.09C350.08 427.09 363.09 414.08 363.09 398.08V71.04C363.09 55.04 350.08 43.09 334.08 43.09H177.92C161.92 43.09 148.90 55.04 148.90 70.82V398.29C148.90 414.29 161.92 427.30 177.92 427.30H212.90V468.90H299.09V427.09zM334.08 427.09" />
      </SvgIcon>
    );
  })
);

BatteryUnknown.displayName = 'BatteryUnknown';

export { BatteryUnknown };
export type { IconComponentProps } from '../types';
