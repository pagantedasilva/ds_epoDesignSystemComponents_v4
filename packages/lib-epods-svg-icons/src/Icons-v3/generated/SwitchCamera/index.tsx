/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SwitchCamera = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SwitchCameraIcon" ref={ref} {...props}>
        <path d="M320.00 160L395.09 235.09L320.00 310.18V256H192.00V310.18L116.90 235.09L192.00 160V214.18H320.00zM427.09 406.18C449.92 406.18 468.90 386.13 468.90 363.09V107.09C468.90 84.05 449.92 64 427.09 64H84.90A42.66 42.66 0 0 0 43.09 107.09V363.09C43.09 386.13 62.08 406.18 84.90 406.18H153.17L192.00 448H320.00L359.04 406.18zM427.09 406.18" />
      </SvgIcon>
    );
  })
);

SwitchCamera.displayName = 'SwitchCamera';

export { SwitchCamera };
export type { IconComponentProps } from '../types';
