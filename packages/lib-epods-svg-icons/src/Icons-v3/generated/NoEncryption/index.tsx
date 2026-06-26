/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const NoEncryption = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NoEncryptionIcon" ref={ref} {...props}>
        <path d="M189.86 384V357.97L151.25 397.01A105.17 105.17 0 0 0 256 490.66A106.66 106.66 0 0 0 363.09 384V340.90H384C407.04 340.90 427.09 321.92 427.09 299.09V120.96L206.08 340.90H321.92V384C321.92 420.05 292.05 450.13 256 450.13S189.86 419.84 189.86 384M448 46.93L421.97 20.90L398.08 45.01Q391.68 43.09 384 42.88H128C104.96 42.88 84.90 62.07 84.90 84.90V299.09C84.90 315.09 94.93 328.96 107.94 336L64 379.09L90.02 404.90zM448 46.93" />
      </SvgIcon>
    );
  })
);

NoEncryption.displayName = 'NoEncryption';

export { NoEncryption };
export type { IconComponentProps } from '../types';
