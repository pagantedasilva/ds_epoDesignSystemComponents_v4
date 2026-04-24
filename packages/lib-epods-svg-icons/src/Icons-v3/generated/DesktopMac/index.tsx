/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DesktopMac = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DesktopMacIcon" ref={ref} {...props}>
        <path d="M448 212.90V427.09H64V212.90zM448 468.90C471.04 468.90 491.09 449.92 491.09 427.09V171.09C491.09 148.05 471.04 128 448 128H299.09L340.90 64V43.09H171.09V64L212.90 128H64A43.94 43.94 0 0 0 20.90 171.09V427.09C20.90 449.92 40.96 468.90 64 468.90zM448 468.90" />
      </SvgIcon>
    );
  })
);

DesktopMac.displayName = 'DesktopMac';

export { DesktopMac };
export type { IconComponentProps } from '../types';
