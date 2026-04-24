/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DialerSip = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DialerSipIcon" ref={ref} {...props}>
        <path d="M427.09 180.90C439.04 180.90 448 171.94 448 160V84.90C448 72.96 439.04 64 427.09 64A363.52 363.52 0 0 0 64 427.09C64 439.04 72.96 448 84.90 448H160C171.94 448 180.90 439.04 180.90 427.09Q180.90 386.77 193.06 350.93C195.2 343.89 193.92 334.93 187.94 328.96L141.01 282.02A326.40 326.40 0 0 1 281.81 141.01L328.96 187.94C334.93 193.92 343.89 194.98 350.93 193.06Q386.77 180.90 427.09 180.90M427.09 404.90V427.09H404.90V404.90zM384 448H448V384H404.90V340.90H384zM320 404.90V340.90H256V363.09H299.09V384H256V448H320V427.09H276.90V404.90zM363.09 448V340.90H340.90V448zM363.09 448" />
      </SvgIcon>
    );
  })
);

DialerSip.displayName = 'DialerSip';

export { DialerSip };
export type { IconComponentProps } from '../types';
