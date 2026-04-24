/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const VpnKey = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VpnKeyIcon" ref={ref} {...props}>
        <path d="M148.90 212.90C171.94 212.90 192 232.96 192 256S171.94 299.09 148.90 299.09A43.09 43.09 0 0 1 148.90 213.12M270.08 299.30H491.09V213.12H448V128H363.09V212.90H270.08A126.93 126.93 0 0 0 148.90 128C78.08 128 20.90 184.96 20.90 256S78.08 384 148.90 384A126.93 126.93 0 0 0 270.08 299.09M270.08 299.09" />
      </SvgIcon>
    );
  })
);

VpnKey.displayName = 'VpnKey';

export { VpnKey };
export type { IconComponentProps } from '../types';
