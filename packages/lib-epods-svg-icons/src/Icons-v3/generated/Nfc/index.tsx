/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Nfc = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NfcIcon" ref={ref} {...props}>
        <path d="M384 384V128H128V384H212.90V340.90H171.09V171.09H340.90V340.90H276.90V292.90C289.92 286.08 299.09 272 299.09 256C299.09 232.96 279.04 212.90 256 212.90A43.94 43.94 0 0 0 212.90 256C212.90 272 222.08 285.86 235.09 292.90V340.90C235.09 363.94 254.08 384 276.90 384zM427.09 84.90V427.09H84.90V84.90zM427.09 468.90C449.92 468.90 468.90 449.92 468.90 427.09V84.90C468.90 62.08 449.92 43.09 427.09 43.09H84.90A42.66 42.66 0 0 0 43.09 84.90V427.09C43.09 449.92 62.08 468.90 84.90 468.90zM427.09 468.90" />
      </SvgIcon>
    );
  })
);

Nfc.displayName = 'Nfc';

export { Nfc };
export type { IconComponentProps } from '../types';
