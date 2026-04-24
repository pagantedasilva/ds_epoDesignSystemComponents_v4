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
        <path d="M189.86 384.21V358.18L151.25 397.22A105.17 105.17 0 0 0 256 490.87A106.66 106.66 0 0 0 363.09 384.21V341.11H384C407.04 341.11 427.09 322.13 427.09 299.30V121.17L206.08 341.11H321.92V384.21C321.92 420.26 292.05 450.34 256 450.34S189.86 420.05 189.86 384.21M448 47.14L421.97 21.11L398.08 45.22Q391.68 43.30 384 43.09H128C104.96 43.09 84.90 62.29 84.90 85.11V299.30C84.90 315.30 94.93 329.17 107.94 336.21L64 379.30L90.02 405.11zM448 47.14" />
      </SvgIcon>
    );
  })
);

NoEncryption.displayName = 'NoEncryption';

export { NoEncryption };
export type { IconComponentProps } from '../types';
